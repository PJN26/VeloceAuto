import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';
import SearchFilters from '../components/vehicle/SearchFilters';
import VehicleCard from '../components/vehicle/VehicleCard';

function DashboardPlaceholder() {
  const [vehicles, setVehicles] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalResults: 0,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({
    make: '',
    model: '',
    category: '',
    minPrice: undefined,
    maxPrice: undefined,
  });
  const [debouncedFilters, setDebouncedFilters] = useState(filters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [purchasingId, setPurchasingId] = useState(null);

  // Debounce filter inputs to avoid excessive API requests
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedFilters(filters);
      setPage(1); // Reset page on filter changes
    }, 400);

    return () => {
      clearTimeout(handler);
    };
  }, [filters]);

  // Fetch vehicles when page or debounced filters change
  const fetchVehicles = async () => {
    setLoading(true);
    setError(null);
    try {
      // Map and sanitize active filter query parameters
      const { make, model, category, minPrice, maxPrice } = debouncedFilters;
      const params = {
        page,
        limit: 8,
        make: make || undefined,
        model: model || undefined,
        category: category || undefined,
        minPrice,
        maxPrice,
      };

      const response = await api.get('/vehicles/search', { params });
      if (response.data?.success) {
        setVehicles(response.data.data.vehicles);
        setPagination(response.data.data.pagination);
      } else {
        throw new Error('Failed to retrieve vehicle inventory');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while fetching vehicles.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, [page, debouncedFilters]);

  // Handles vehicle purchase flow: triggers loading indicator, posts to backend,
  // optimistically updates inventory UI, and handles session token conflicts or rollbacks.
  const handlePurchase = async (id) => {
    setPurchasingId(id);
    const toastId = toast.loading('Processing purchase transaction...');
    try {
      const response = await api.post(`/vehicles/${id}/purchase`);
      if (response.data?.success) {
        toast.success('Vehicle purchased successfully!', { id: toastId });
        
        // Optimistically update quantity locally in state to keep UX responsive
        setVehicles((prevVehicles) =>
          prevVehicles.map((v) =>
            v._id === id ? { ...v, quantity: Math.max(0, v.quantity - 1) } : v
          )
        );
        
        // Refresh full state in background to pull any changes
        fetchVehicles();
      } else {
        throw new Error('Transaction rejected by server.');
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error?.message || err.message || 'Failed to complete purchase.';
      toast.error(errorMsg, { id: toastId });
      // Reload on conflict/out of stock errors
      fetchVehicles();
    } finally {
      setPurchasingId(null);
    }
  };

  // Helper handler for search filter updates
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Dashboard Top Section */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
            Vehicle Catalog
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Browse our complete inventory, search for specific models, and make purchases.
          </p>
        </div>
      </div>

      {/* Filter Control Box */}
      <SearchFilters onFilterChange={handleFilterChange} />

      {/* Dynamic Grid Contents */}
      {error ? (
        /* Error panel */
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 text-center shadow-md">
          <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-400 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Error Loading Catalog</h3>
          <p className="text-sm text-slate-400 max-w-sm mx-auto mb-6">{error}</p>
          <button
            onClick={fetchVehicles}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg transition-colors active:scale-95"
          >
            Try Again
          </button>
        </div>
      ) : loading && vehicles.length === 0 ? (
        /* Grid Loader Skeleton */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, index) => (
            <div
              key={index}
              className="bg-slate-900/20 border border-slate-850 rounded-2xl p-5 h-[360px] animate-pulse flex flex-col justify-between"
            >
              <div className="bg-slate-850 h-32 rounded-xl mb-4"></div>
              <div>
                <div className="h-4 bg-slate-800 rounded w-2/3 mb-2"></div>
                <div className="h-3.5 bg-slate-850 rounded w-1/2 mb-4"></div>
              </div>
              <div className="flex items-center justify-between border-t border-slate-850 pt-4">
                <div className="h-6 bg-slate-800 rounded w-1/3"></div>
                <div className="h-8 bg-slate-800 rounded w-24"></div>
              </div>
            </div>
          ))}
        </div>
      ) : vehicles.length === 0 ? (
        /* Empty State Screen */
        <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-16 text-center shadow-lg">
          <div className="w-16 h-16 rounded-full bg-slate-800/50 text-slate-500 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-white mb-2">No Vehicles Found</h3>
          <p className="text-sm text-slate-400 max-w-sm mx-auto">
            {"We couldn't find any vehicles matching your search criteria. Try modifying your filters or clear them to see all."}
          </p>
        </div>
      ) : (
        /* Grid Display list */
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {vehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle._id}
                vehicle={vehicle}
                onPurchase={handlePurchase}
                isPurchasing={purchasingId === vehicle._id}
              />
            ))}
          </div>

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-4">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={!pagination.hasPrevPage || loading}
                className="px-4 py-2 border border-slate-800 hover:border-slate-700 bg-slate-900/50 disabled:opacity-30 disabled:pointer-events-none text-slate-300 font-semibold rounded-xl text-xs uppercase tracking-wide transition-all active:scale-[0.98]"
              >
                Previous
              </button>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                Page {pagination.currentPage} of {pagination.totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                disabled={!pagination.hasNextPage || loading}
                className="px-4 py-2 border border-slate-800 hover:border-slate-700 bg-slate-900/50 disabled:opacity-30 disabled:pointer-events-none text-slate-300 font-semibold rounded-xl text-xs uppercase tracking-wide transition-all active:scale-[0.98]"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default DashboardPlaceholder;
