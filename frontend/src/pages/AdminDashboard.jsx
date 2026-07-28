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
  const fetchInventory = async (showSkeleton = true) => {
    if (showSkeleton) setLoading(true);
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
      if (showSkeleton) setLoading(false);
    }
  };

  useEffect(() => {
    // Fetch immediately on mount/page change
    fetchInventory(true);

    // Set up periodic polling (silent background refetch)
    const interval = setInterval(() => {
      fetchInventory(false);
    }, 10000); // Polling every 10 seconds

    // Clean up interval on unmount
    return () => clearInterval(interval);
  }, [page]);

  // Handle addition/edition submission
  const handleFormSubmit = async (data, imageFile) => {
    setFormSubmitting(true);
    const toastId = toast.loading(
      editingVehicle ? 'Updating vehicle details...' : 'Creating new vehicle catalog profile...'
    );
    try {
      const formData = new FormData();

      // Append fields to FormData, skipping non-spec attributes and dealership fields (enforced by backend)
      Object.keys(data).forEach((key) => {
        if (['_id', 'createdBy', 'createdAt', 'updatedAt', 'images', '__v', 'dealership', 'dealershipId'].includes(key)) {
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
      const response = await api.post(`/vehicles/${id}/restock`, {
        quantity: parseInt(quantity, 10),
      });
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-in fade-in duration-500">
      {/* Top Banner section */}
      <div className="mb-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-b border-brand-border/30 pb-8">
        <div>
          <h1 className="text-3xl md:text-5xl font-sans font-black uppercase text-brand-text tracking-tight">
            Admin Control Center
          </h1>
          <p className="text-sm text-brand-text-muted mt-2">
            Manage showroom specifications, delete records, and restock catalog lines.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="sm:self-center inline-flex items-center gap-2 px-6 py-3 bg-brand-red hover:bg-red-600 text-white text-xs font-bold uppercase tracking-widest rounded-xl shadow-lg shadow-brand-red/15 hover:shadow-brand-red/35 transition-all duration-300 active:scale-95 cursor-pointer"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add New Vehicle
        </button>
      </div>

      {/* Grid displays */}
      {error ? (
        <div className="bg-brand-surface/40 backdrop-blur-md border border-brand-border/40 rounded-3xl p-12 text-center shadow-2xl">
          <h3 className="text-lg font-bold text-brand-text mb-2">Error Loading Catalog</h3>
          <p className="text-sm text-brand-text-muted max-w-sm mx-auto mb-6">{error}</p>
          <button
            onClick={fetchInventory}
            className="px-5 py-2.5 bg-brand-red hover:bg-red-600 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            Try Again
          </button>
        </div>
      ) : loading && vehicles.length === 0 ? (
        <div className="space-y-4 animate-pulse">
          <div className="bg-brand-card/30 border border-brand-border/40 h-14 rounded-2xl"></div>
          <div className="bg-brand-card/20 border border-brand-border/40 h-72 rounded-3xl"></div>
        </div>
      ) : vehicles.length === 0 ? (
        <div className="bg-brand-surface/30 backdrop-blur-md border border-brand-border/40 rounded-3xl p-16 text-center shadow-2xl">
          <h3 className="text-lg font-bold text-brand-text mb-2">Inventory is Empty</h3>
          <p className="text-sm text-brand-text-muted max-w-sm mx-auto mb-6">
            {'There are no vehicles currently stored in the system catalog database.'}
          </p>
          <button
            onClick={openCreateModal}
            className="px-5 py-2.5 bg-brand-red hover:bg-red-600 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            Create First Vehicle
          </button>
        </div>
      ) : (
        /* Data Table */
        <div className="overflow-x-auto bg-brand-card/30 backdrop-blur-xl border border-brand-border/40 rounded-3xl shadow-2xl mt-8">
          <table className="min-w-full divide-y divide-brand-border/30">
            <thead className="bg-brand-surface/60">
              <tr>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-brand-text-muted uppercase tracking-widest">
                  Make / Model
                </th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-brand-text-muted uppercase tracking-widest">
                  Category
                </th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-brand-text-muted uppercase tracking-widest font-mono">
                  VIN
                </th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-brand-text-muted uppercase tracking-widest">
                  Price
                </th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-brand-text-muted uppercase tracking-widest">
                  Qty
                </th>
                <th className="px-6 py-4 text-left text-[10px] font-bold text-brand-text-muted uppercase tracking-widest">
                  Status
                </th>
                <th className="px-6 py-4 text-right text-[10px] font-bold text-brand-text-muted uppercase tracking-widest">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/20">
              {vehicles.map((v) => (
                <tr key={v._id} className="hover:bg-brand-surface/40 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-bold text-brand-text">{v.make}</div>
                    <div className="text-xs text-brand-text-muted mt-0.5 uppercase tracking-wider">
                      {v.model} ({v.year})
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-brand-text-muted capitalize">
                    {v.category || '—'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-xs text-brand-text-muted font-mono">
                    {v.vin}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-black text-brand-text">
                    ${v.price.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-brand-text font-mono font-medium">
                    {v.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-3 py-1 rounded-xl text-[9px] font-bold uppercase tracking-widest border ${
                        v.quantity === 0
                          ? 'bg-red-500/10 text-red-500 border-red-500/20'
                          : v.status === 'available'
                            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}
                    >
                      {v.quantity === 0 ? 'Out of Stock' : v.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-[10px] font-bold tracking-widest gap-2.5 justify-end flex">
                    {/* Restock Button */}
                    <button
                      onClick={() => openRestockModal(v)}
                      className="px-3 py-1.5 border border-indigo-500/30 hover:border-indigo-500/60 bg-indigo-500/5 hover:bg-indigo-500/15 text-indigo-400 rounded-xl uppercase transition-all duration-300 cursor-pointer"
                    >
                      Restock
                    </button>

                    {/* Edit Button */}
                    <button
                      onClick={() => openEditModal(v)}
                      className="px-3 py-1.5 border border-brand-border/40 hover:border-brand-text-muted bg-brand-surface/40 hover:bg-brand-surface/80 text-brand-text-muted hover:text-brand-text rounded-xl uppercase transition-all duration-300 cursor-pointer"
                    >
                      Edit
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={() => handleDelete(v._id, v.make, v.model)}
                      className="px-3 py-1.5 border border-red-500/30 hover:border-red-500/60 bg-red-500/5 hover:bg-red-500/15 text-red-400 rounded-xl uppercase transition-all duration-300 cursor-pointer"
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
            <div className="p-6 bg-brand-surface/40 border-t border-brand-border/30 flex items-center justify-between">
              <span className="text-[10px] text-brand-text-muted font-mono tracking-widest uppercase">
                Total catalog records: {pagination.totalResults}
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={!pagination.hasPrevPage || loading}
                  className="px-4 py-2 border border-brand-border/40 hover:border-brand-red/40 hover:text-brand-red bg-brand-card/45 disabled:opacity-30 disabled:pointer-events-none text-brand-text-muted hover:text-brand-text font-bold rounded-xl text-[10px] uppercase tracking-widest transition-all active:scale-[0.98] cursor-pointer"
                >
                  Prev
                </button>
                <span className="text-[10px] font-mono text-brand-text-muted uppercase tracking-widest">
                  {pagination.currentPage} / {pagination.totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                  disabled={!pagination.hasNextPage || loading}
                  className="px-4 py-2 border border-brand-border/40 hover:border-brand-red/40 hover:text-brand-red bg-brand-card/45 disabled:opacity-30 disabled:pointer-events-none text-brand-text-muted hover:text-brand-text font-bold rounded-xl text-[10px] uppercase tracking-widest transition-all active:scale-[0.98] cursor-pointer"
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
