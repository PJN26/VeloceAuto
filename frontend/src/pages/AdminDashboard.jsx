import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';
import VehicleForm from '../components/forms/VehicleForm';
import RestockModal from '../components/forms/RestockModal';

function AdminDashboard() {
  const [vehicles, setVehicles] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalResults: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal contexts
  const [formOpen, setFormOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [formSubmitting, setFormSubmitting] = useState(false);

  const [restockOpen, setRestockOpen] = useState(false);
  const [restockVehicle, setRestockVehicle] = useState(null);
  const [restockSubmitting, setRestockSubmitting] = useState(false);

  // Fetch full inventory catalog
  const fetchInventory = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/vehicles', { params: { page, limit: 10 } });
      if (response.data?.success) {
        setVehicles(response.data.data.vehicles);
        setPagination(response.data.data.pagination);
      } else {
        throw new Error('Failed to load inventory.');
      }
    } catch (err) {
      setError(err.message || 'Error occurred while loading data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, [page]);

  // Handle addition/edition submission
  const handleFormSubmit = async (data, imageFile) => {
    setFormSubmitting(true);
    const toastId = toast.loading(
      editingVehicle ? 'Updating vehicle details...' : 'Creating new vehicle catalog profile...'
    );
    try {
      const formData = new FormData();
      
      // Append fields to FormData, skipping non-spec attributes
      Object.keys(data).forEach((key) => {
        if (['_id', 'createdBy', 'createdAt', 'updatedAt', 'images', '__v'].includes(key)) {
          return;
        }
        if (data[key] !== undefined && data[key] !== null) {
          formData.append(key, data[key]);
        }
      });

      if (imageFile) {
        formData.append('image', imageFile);
      }

      let response;
      const headers = { 'Content-Type': 'multipart/form-data' };

      if (editingVehicle) {
        response = await api.put(`/vehicles/${editingVehicle._id}`, formData, { headers });
      } else {
        response = await api.post('/vehicles', formData, { headers });
      }

      if (response.data?.success) {
        toast.success(
          editingVehicle
            ? 'Vehicle specifications updated successfully!'
            : 'Vehicle profile created successfully!',
          { id: toastId }
        );
        setFormOpen(false);
        setEditingVehicle(null);
        fetchInventory();
      } else {
        throw new Error('Operation rejected by backend API.');
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.error?.message || err.message || 'Failed to submit vehicle records.';
      toast.error(errorMsg, { id: toastId });
    } finally {
      setFormSubmitting(false);
    }
  };

  // Handles vehicle deletion logic: prompts the user with a browser confirmation dialog,
  // then dispatches DELETE command to backend and refreshes listing records on success.
  const handleDelete = async (id, make, model) => {
    const confirmation = window.confirm(
      `Are you sure you want to permanently delete the ${make} ${model} from the system catalog? This action cannot be undone.`
    );
    if (!confirmation) return;

    const toastId = toast.loading('Deleting vehicle listing...');
    try {
      const response = await api.delete(`/vehicles/${id}`);
      if (response.data?.success) {
        toast.success('Vehicle deleted successfully.', { id: toastId });
        fetchInventory();
      } else {
        throw new Error('Delete rejected by backend API.');
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.error?.message || err.message || 'Failed to delete vehicle.';
      toast.error(errorMsg, { id: toastId });
    }
  };

  // Handle Restock operation
  const handleRestock = async (id, quantity) => {
    setRestockSubmitting(true);
    const toastId = toast.loading('Registering restock inventory count...');
    try {
      const response = await api.post(`/vehicles/${id}/restock`, { quantity: parseInt(quantity, 10) });
      if (response.data?.success) {
        toast.success('Inventory stock level incremented successfully!', { id: toastId });
        setRestockOpen(false);
        setRestockVehicle(null);
        fetchInventory();
      } else {
        throw new Error('Restock rejected by backend API.');
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.error?.message || err.message || 'Failed to restock vehicle.';
      toast.error(errorMsg, { id: toastId });
    } finally {
      setRestockSubmitting(false);
    }
  };

  const openCreateModal = () => {
    setEditingVehicle(null);
    setFormOpen(true);
  };

  const openEditModal = (vehicle) => {
    setEditingVehicle(vehicle);
    setFormOpen(true);
  };

  const openRestockModal = (vehicle) => {
    setRestockVehicle(vehicle);
    setRestockOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top Banner section */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-900 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Admin Control Center</h1>
          <p className="text-sm text-slate-400 mt-1.5">
            Admin privilege panel: Manage inventory specifications, delete records, and restock catalog lines.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="sm:self-center inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/35 transition-all duration-300 active:scale-95"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add New Vehicle
        </button>
      </div>

      {/* Grid displays */}
      {error ? (
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 text-center shadow-md">
          <h3 className="text-lg font-bold text-white mb-2">Error Loading Catalog</h3>
          <p className="text-sm text-slate-400 max-w-sm mx-auto mb-6">{error}</p>
          <button
            onClick={fetchInventory}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg transition-colors active:scale-95"
          >
            Try Again
          </button>
        </div>
      ) : loading && vehicles.length === 0 ? (
        <div className="space-y-4 animate-pulse">
          <div className="bg-slate-900/20 h-12 rounded-xl"></div>
          <div className="bg-slate-900/20 h-64 rounded-xl"></div>
        </div>
      ) : vehicles.length === 0 ? (
        <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-16 text-center shadow-lg">
          <h3 className="text-lg font-bold text-white mb-2">Inventory is Empty</h3>
          <p className="text-sm text-slate-400 max-w-sm mx-auto mb-6">
            {"There are no vehicles currently stored in the system catalog database."}
          </p>
          <button
            onClick={openCreateModal}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg transition-colors active:scale-95"
          >
            Create First Vehicle
          </button>
        </div>
      ) : (
        /* Data Table */
        <div className="overflow-x-auto bg-slate-900/30 border border-slate-800/80 rounded-2xl shadow-xl">
          <table className="min-w-full divide-y divide-slate-800/50">
            <thead className="bg-slate-900/50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Make / Model</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">VIN</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Qty</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/40">
              {vehicles.map((v) => (
                <tr key={v._id} className="hover:bg-slate-900/20 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-white">{v.make}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{v.model} ({v.year})</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300 capitalize">
                    {v.category || '—'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-400 font-mono">
                    {v.vin}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-white">
                    ${v.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-300">
                    {v.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        v.quantity === 0
                          ? 'bg-red-500/10 text-red-400 border-red-500/20'
                          : v.status === 'available'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}
                    >
                      {v.quantity === 0 ? 'Out of Stock' : v.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-semibold gap-3 justify-end flex">
                    {/* Restock Button */}
                    <button
                      onClick={() => openRestockModal(v)}
                      className="px-2.5 py-1 border border-indigo-500/20 hover:border-indigo-500/50 bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-400 rounded-lg transition-all"
                    >
                      Restock
                    </button>

                    {/* Edit Button */}
                    <button
                      onClick={() => openEditModal(v)}
                      className="px-2.5 py-1 border border-slate-800 hover:border-slate-700 bg-slate-950/20 hover:bg-slate-900/30 text-slate-300 rounded-lg transition-all"
                    >
                      Edit
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={() => handleDelete(v._id, v.make, v.model)}
                      className="px-2.5 py-1 border border-red-500/20 hover:border-red-500/50 bg-red-500/5 hover:bg-red-500/10 text-red-400 rounded-lg transition-all"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Paging */}
          {pagination.totalPages > 1 && (
            <div className="p-4 bg-slate-900/20 border-t border-slate-800/40 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-mono">
                Total catalog records: {pagination.totalResults}
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={!pagination.hasPrevPage || loading}
                  className="px-3.5 py-1.5 border border-slate-800 hover:border-slate-700 bg-slate-900/50 disabled:opacity-35 text-slate-400 hover:text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  Prev
                </button>
                <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                  {pagination.currentPage} / {pagination.totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                  disabled={!pagination.hasNextPage || loading}
                  className="px-3.5 py-1.5 border border-slate-800 hover:border-slate-700 bg-slate-900/50 disabled:opacity-35 text-slate-400 hover:text-white rounded-lg text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Reusable Form Modal */}
      {formOpen && (
        <VehicleForm
          vehicle={editingVehicle}
          onSubmit={handleFormSubmit}
          onClose={() => setFormOpen(false)}
          isSubmitting={formSubmitting}
        />
      )}

      {/* Restock Modal */}
      {restockOpen && (
        <RestockModal
          vehicle={restockVehicle}
          onSubmit={handleRestock}
          onClose={() => setRestockOpen(false)}
          isSubmitting={restockSubmitting}
        />
      )}
    </div>
  );
}

export default AdminDashboard;
