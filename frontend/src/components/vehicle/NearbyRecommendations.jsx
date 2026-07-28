import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../../services/api';

function NearbyRecommendations({ vehicleId, vehicleQuantity }) {
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Only fetch recommendations if the vehicle is out of stock (quantity === 0)
    if (vehicleQuantity !== 0) {
      setRecommendations(null);
      return;
    }

    const fetchRecommendations = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/vehicles/${vehicleId}/nearby`);
        if (response.data?.success) {
          setRecommendations(response.data.data);
        } else {
          throw new Error('Failed to retrieve nearby recommendations.');
        }
      } catch (err) {
        setError(err.message || 'Failed to load nearby recommendations.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [vehicleId, vehicleQuantity]);

  // If vehicle is in stock, do not display anything
  if (vehicleQuantity > 0) {
    return null;
  }

  // 1. Loading State
  if (loading) {
    return (
      <div className="mt-12 w-full" data-testid="skeleton-loader">
        <h3 className="text-lg font-bold mb-6 text-brand-text animate-pulse">
          Searching Nearby Dealerships...
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <div
              key={i}
              className="bg-brand-card/30 border border-brand-border/40 rounded-2xl p-5 h-56 animate-pulse flex flex-col justify-between"
            >
              <div className="flex gap-4">
                <div className="w-24 h-24 bg-brand-border/20 rounded-xl"></div>
                <div className="flex-1 space-y-3">
                  <div className="h-4 bg-brand-border/30 rounded w-2/3"></div>
                  <div className="h-3 bg-brand-border/20 rounded w-1/2"></div>
                  <div className="h-3 bg-brand-border/20 rounded w-3/4"></div>
                </div>
              </div>
              <div className="h-8 bg-brand-border/30 rounded-xl w-full mt-4"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 2. Error State
  if (error) {
    return (
      <div className="mt-12 p-6 bg-red-500/10 border border-red-500/20 rounded-2xl text-center">
        <svg
          className="w-8 h-8 text-red-500 mx-auto mb-2"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
        <p className="text-sm font-semibold text-brand-text">Failed to load nearby recommendations.</p>
      </div>
    );
  }

  // If no recommendations data fetched yet
  if (!recommendations) {
    return null;
  }

  const { sameCars = [], similarCars = [] } = recommendations;
  const hasNoRecommendations = sameCars.length === 0 && similarCars.length === 0;

  // 3. Empty State
  if (hasNoRecommendations) {
    return (
      <div className="mt-12 p-8 bg-brand-surface/30 border border-brand-border/40 rounded-3xl text-center max-w-2xl mx-auto shadow-lg">
        <svg
          className="w-12 h-12 text-brand-text-muted/40 mx-auto mb-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25A7.5 7.5 0 1119.5 10.5z"
          />
        </svg>
        <h4 className="text-sm font-black uppercase tracking-widest text-brand-text mb-1">
          No Alternatives Found
        </h4>
        <p className="text-xs text-brand-text-muted">
          No nearby dealerships currently have this vehicle or a similar one in stock.
        </p>
      </div>
    );
  }

  // Helper Card Render Component
  const renderCard = (rec, index) => {
    const { vehicle: recVehicle, dealership, distance } = rec;
    const distanceFormatted = typeof distance === 'number' ? `${distance.toFixed(1)} km away` : '';

    return (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ y: -4 }}
        key={recVehicle._id}
        className="bg-brand-card/45 border border-brand-border/40 hover:border-brand-red/30 rounded-2xl overflow-hidden shadow-lg p-5 flex flex-col justify-between transition-colors duration-300"
      >
        <div className="flex gap-4">
          {/* Card left: Vehicle Image or placeholder */}
          <div className="w-24 h-24 bg-zinc-950 border border-brand-border/30 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center relative">
            {recVehicle.image ? (
              <img
                src={recVehicle.image}
                alt={`${recVehicle.make} ${recVehicle.model}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <svg
                className="w-8 h-8 text-brand-text-muted/30"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124l-.077-1.25V14.25m-18 0h18m-18 0l-1.09-4.36A1.5 1.5 0 013.318 8.25h17.364a1.5 1.5 0 011.458 1.64l-1.09 4.36m-18 0h18m-14.25 0V11.25m3.75 3V11.25m3.75 3V11.25m3.75 3V11.25"
                />
              </svg>
            )}
            {recVehicle.category && (
              <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded text-[7px] font-bold uppercase tracking-widest bg-brand-bg/85 text-brand-red border border-brand-red/10">
                {recVehicle.category}
              </span>
            )}
          </div>

          {/* Card right: specs & dealership info */}
          <div className="flex-grow min-w-0">
            <div className="flex justify-between items-start gap-2">
              <div className="min-w-0">
                <h4 className="text-sm font-black text-brand-text truncate uppercase leading-tight" title={`${recVehicle.make} ${recVehicle.model}`}>
                  {recVehicle.make} {recVehicle.model}
                </h4>
                <p className="text-[11px] text-brand-text-muted mt-0.5 font-semibold truncate" title={dealership.name}>
                  {dealership.name}
                </p>
              </div>
              <span className="text-[10px] font-black text-brand-text whitespace-nowrap bg-brand-surface border border-brand-border px-2 py-0.5 rounded-lg flex-shrink-0">
                ${recVehicle.price.toLocaleString()}
              </span>
            </div>

            <div className="mt-3 text-[10px] text-brand-text-muted space-y-0.5">
              <p className="truncate">📍 {dealership.address}, {dealership.city}</p>
              <p>📞 {dealership.phone}</p>
            </div>
          </div>
        </div>

        {/* Footer: Distance badge */}
        <div className="mt-4 pt-3 border-t border-brand-border/20 flex items-center justify-between">
          <span className="text-[9px] font-black uppercase text-brand-red tracking-widest">
            {distanceFormatted}
          </span>
          <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-wider">
            In Stock
          </span>
        </div>
      </motion.div>
    );
  };

  // 4. Recommendations List Layout
  return (
    <div className="mt-12 w-full border-t border-brand-border/40 pt-8">
      <h3 className="text-lg font-black uppercase tracking-widest text-brand-text mb-8">
        Available Nearby
      </h3>

      {/* Same Vehicle Available Nearby */}
      {sameCars.length > 0 && (
        <div className="mb-10">
          <h4 className="text-xs font-black tracking-widest uppercase text-brand-red mb-4">
            Same Vehicle Available Nearby
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sameCars.map((rec, i) => renderCard(rec, i))}
          </div>
        </div>
      )}

      {/* Similar Vehicles You May Like */}
      {similarCars.length > 0 && (
        <div>
          <h4 className="text-xs font-black tracking-widest uppercase text-brand-muted mb-4">
            Similar Vehicles You May Like
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {similarCars.map((rec, i) => renderCard(rec, sameCars.length + i))}
          </div>
        </div>
      )}
    </div>
  );
}

export default NearbyRecommendations;
