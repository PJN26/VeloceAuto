import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import api from '../services/api';
import SearchFilters from '../components/vehicle/SearchFilters';
import VehicleCard from '../components/vehicle/VehicleCard';
import VehicleDetailsModal from '../components/vehicle/VehicleDetailsModal';

function DashboardPlaceholder() {
  const location = useLocation();
  const navigate = useNavigate();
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
  const [selectedVehicle, setSelectedVehicle] = useState(null);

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
  const fetchVehicles = async (showSkeleton = true) => {
    if (showSkeleton) setLoading(true);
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
      if (showSkeleton) setLoading(false);
    }
  };

  useEffect(() => {
    // Fetch immediately on mount/page change
    fetchVehicles(true);

    // Set up periodic polling (silent background refetch)
    const interval = setInterval(() => {
      fetchVehicles(false);
    }, 10000); // Polling every 10 seconds

    // Clean up interval on unmount
    return () => clearInterval(interval);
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
        setSelectedVehicle((prev) => {
          if (prev && prev._id === id) {
            return { ...prev, quantity: Math.max(0, prev.quantity - 1) };
          }
          return prev;
        });

        // Refresh full state in background to pull any changes
        fetchVehicles();
      } else {
        throw new Error('Transaction rejected by server.');
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.error?.message || err.message || 'Failed to complete purchase.';
      toast.error(errorMsg, { id: toastId });
      // Reload on conflict/out of stock errors
      fetchVehicles();
    } finally {
      setPurchasingId(null);
    }
  };

  // Handle restoration of vehicle details & purchase context after login redirect
  useEffect(() => {
    if (location.state?.selectVehicleId) {
      const vehicleId = location.state.selectVehicleId;
      const autoPurchase = location.state.autoPurchase;

      const fetchAndSelect = async () => {
        try {
          const response = await api.get(`/vehicles/${vehicleId}`);
          if (response.data?.success) {
            const vehicle = response.data.data.vehicle;
            setSelectedVehicle(vehicle);
            if (autoPurchase && vehicle.quantity > 0) {
              handlePurchase(vehicleId);
            }
          }
        } catch (err) {
          console.error('Failed to retrieve redirect vehicle context:', err);
        }
      };

      fetchAndSelect();
      // Clear location state to prevent repeat triggers on reload
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, navigate, location.pathname]);

  // Helper handler for search filter updates
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="w-full bg-brand-bg min-h-screen text-brand-text transition-colors duration-300">
      {/* Cinematic Hero Section */}
      <div className="relative h-[88vh] w-full flex items-center justify-center overflow-hidden border-b border-brand-border/30 bg-zinc-950">
        {/* Dark overlay graphic of sports car */}
        <div
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1600&auto=format&fit=crop&q=80')] bg-cover bg-center"
          style={{ filter: 'brightness(0.3)' }}
        ></div>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/50 to-transparent"></div>
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-zinc-950/70"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 flex flex-col items-center">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-brand-red font-sans text-xs md:text-sm font-black tracking-[0.3em] uppercase mb-4"
          >
            Exceptional Cars. Exceptional Experience.
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl md:text-8xl font-sans font-black uppercase text-white tracking-tight leading-none mb-6"
          >
            Find Your{' '}
            <span className="font-display font-light italic lowercase text-brand-red">
              perfect match
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-xl text-zinc-300 text-sm md:text-base mb-8 font-light leading-relaxed"
          >
            Discover a curated collection of ultra-luxury performance vehicles, supercars, and
            premium family utility transports. Engineered to inspire your journey.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 items-center justify-center"
          >
            <button
              onClick={() => {
                document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-3.5 rounded-xl bg-brand-red hover:bg-red-600 font-sans font-bold text-xs uppercase tracking-widest text-white shadow-xl shadow-brand-red/20 hover:shadow-brand-red/40 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              Browse Inventory
            </button>
            <button
              onClick={() => {
                document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-3.5 rounded-xl bg-brand-surface/40 backdrop-blur-md border border-brand-border/40 hover:bg-brand-surface/80 text-xs uppercase tracking-widest font-sans font-bold text-white hover:border-brand-red/30 hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              Learn More
            </button>
          </motion.div>
        </div>
      </div>

      {/* Catalog Display container */}
      <div
        id="catalog-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 scroll-mt-24"
      >
        {/* Dashboard Top Section */}
        <div className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-2xl md:text-5xl font-sans font-black uppercase text-brand-text tracking-tight">
              Vehicle Showroom
            </h2>
            <p className="text-brand-text-muted text-sm mt-2">
              Browse our complete inventory, search for specific models, and make purchases.
            </p>
          </div>
        </div>

        {/* Filter Control Box */}
        <SearchFilters onFilterChange={handleFilterChange} />

        {/* Dynamic Grid Contents */}
        {error ? (
          /* Error panel */
          <div className="bg-brand-surface/30 backdrop-blur-md border border-brand-border/40 rounded-3xl p-12 text-center shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mx-auto mb-4 border border-red-500/20">
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-brand-text mb-2">Error Loading Catalog</h3>
            <p className="text-sm text-brand-text-muted max-w-sm mx-auto mb-6">{error}</p>
            <button
              onClick={fetchVehicles}
              className="px-5 py-2.5 bg-brand-red hover:bg-red-600 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-lg transition-all active:scale-95 cursor-pointer"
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
                className="bg-brand-card/30 border border-brand-border/40 rounded-3xl p-5 h-[400px] animate-pulse flex flex-col justify-between"
              >
                <div className="bg-brand-border/20 h-44 rounded-2xl mb-4"></div>
                <div>
                  <div className="h-5 bg-brand-border/30 rounded-lg w-2/3 mb-2"></div>
                  <div className="h-4 bg-brand-border/20 rounded-lg w-1/2 mb-4"></div>
                </div>
                <div className="flex items-center justify-between border-t border-brand-border/30 pt-4">
                  <div className="h-6 bg-brand-border/30 rounded-lg w-1/3"></div>
                  <div className="h-9 bg-brand-border/30 rounded-lg w-24"></div>
                </div>
              </div>
            ))}
          </div>
        ) : vehicles.length === 0 ? (
          /* Empty State Screen */
          <div className="bg-brand-surface/30 backdrop-blur-md border border-brand-border/40 rounded-3xl p-16 text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-brand-border/20 text-brand-text-muted flex items-center justify-center mx-auto mb-4 border border-brand-border/40">
              <svg
                className="w-7 h-7"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-brand-text mb-2">No Vehicles Found</h3>
            <p className="text-sm text-brand-text-muted max-w-sm mx-auto">
              {
                "We couldn't find any vehicles matching your search criteria. Try modifying your filters or clear them to see all."
              }
            </p>
          </div>
        ) : (
          /* Grid Display list */
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            >
              {vehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle._id}
                  vehicle={vehicle}
                  onPurchase={handlePurchase}
                  isPurchasing={purchasingId === vehicle._id}
                  onSelect={() => setSelectedVehicle(vehicle)}
                />
              ))}
            </motion.div>

            {/* Pagination Controls */}
            {pagination.totalPages > 1 && (
              <div className="mt-16 flex items-center justify-center gap-4">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={!pagination.hasPrevPage || loading}
                  className="px-5 py-2.5 border border-brand-border/40 hover:border-brand-red/40 hover:text-brand-red bg-brand-card/40 disabled:opacity-30 disabled:pointer-events-none text-brand-text font-bold rounded-xl text-[10px] uppercase tracking-widest transition-all active:scale-[0.98] cursor-pointer"
                >
                  Previous
                </button>
                <span className="text-[10px] font-mono text-brand-text-muted uppercase tracking-widest">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                  disabled={!pagination.hasNextPage || loading}
                  className="px-5 py-2.5 border border-brand-border/40 hover:border-brand-red/40 hover:text-brand-red bg-brand-card/40 disabled:opacity-30 disabled:pointer-events-none text-brand-text font-bold rounded-xl text-[10px] uppercase tracking-widest transition-all active:scale-[0.98] cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </div>
      <VehicleDetailsModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onPurchase={handlePurchase}
        isPurchasing={purchasingId === selectedVehicle?._id}
      />
    </div>
  );
}

export default DashboardPlaceholder;
