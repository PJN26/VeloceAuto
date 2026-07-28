import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import NearbyRecommendations from './NearbyRecommendations';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

function VehicleDetailsModal({ vehicle, onClose, onPurchase, isPurchasing }) {
  const isOutOfStock = vehicle ? vehicle.quantity === 0 : false;
  const [hasNearbyStores, setHasNearbyStores] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!vehicle || !isOutOfStock) {
      setHasNearbyStores(false);
      return;
    }
    let isMounted = true;
    api.get(`/vehicles/${vehicle._id}/nearby`)
      .then((response) => {
        if (isMounted && response.data?.success) {
          const { sameCars = [], similarCars = [] } = response.data.data;
          if (sameCars.length > 0 || similarCars.length > 0) {
            setHasNearbyStores(true);
          }
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, [vehicle, isOutOfStock]);

  const scrollToRecommendations = () => {
    const element = document.getElementById('available-nearby');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!vehicle) return null;

  const {
    _id,
    make,
    model,
    category,
    price,
    quantity,
    year,
    image,
    vin,
    color,
    mileage,
    fuelType,
    transmission,
    bodyType,
    description,
  } = vehicle;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-hidden">
        {/* Backdrop blur overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="relative w-full max-w-4xl bg-brand-surface border border-brand-border/60 rounded-3xl shadow-2xl overflow-y-auto max-h-[85vh] p-6 md:p-8 z-10 scrollbar-thin"
        >
          {/* Close button icon */}
          <button
            onClick={onClose}
            aria-label="Close details"
            className="absolute top-6 right-6 text-brand-text-muted hover:text-brand-red bg-brand-card hover:bg-brand-border p-2 rounded-full border border-brand-border/40 transition-colors z-20 cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Main Specifications layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Left Column: Image & Badges */}
            <div className="relative bg-zinc-950 border border-brand-border/40 rounded-2xl overflow-hidden aspect-video md:aspect-[4/3] flex items-center justify-center">
              {image ? (
                <img
                  src={image}
                  alt={`${make} ${model}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <svg
                  className="w-20 h-20 text-brand-text-muted/20"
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
              {category && (
                <span className="absolute top-4 left-4 px-2.5 py-0.5 rounded-lg text-[9px] font-bold tracking-widest uppercase bg-brand-bg/80 text-brand-red border border-brand-red/20 z-10 backdrop-blur-md">
                  {category}
                </span>
              )}
              <span
                className={`absolute top-4 right-4 px-2.5 py-0.5 rounded-lg text-[9px] font-bold tracking-widest uppercase border z-10 backdrop-blur-md ${
                  isOutOfStock
                    ? 'bg-red-500/10 text-red-500 border-red-500/20'
                    : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                }`}
              >
                {isOutOfStock ? 'Sold Out' : `${quantity} Available`}
              </span>
            </div>

            {/* Right Column: Car Details / Purchase Panel */}
            <div className="flex flex-col justify-between h-full">
              <div>
                <div className="flex justify-between items-baseline gap-2 pr-12">
                  <h2 className="text-2xl md:text-4xl font-black text-brand-text uppercase tracking-tight leading-tight">
                    {make}
                  </h2>
                  <span className="text-xs text-brand-text-muted font-mono tracking-widest">
                    {year}
                  </span>
                </div>
                <p className="text-sm font-bold text-brand-red uppercase tracking-wider mt-1">
                  {model}
                </p>

                {/* Showroom Value */}
                <div className="mt-5 bg-brand-card/40 border border-brand-border/30 rounded-2xl p-4">
                  <span className="text-[9px] text-brand-text-muted uppercase tracking-widest block font-bold mb-0.5">
                    Showroom MSRP
                  </span>
                  <span className="text-2xl md:text-3xl font-black bg-gradient-to-r from-brand-text to-brand-text-muted bg-clip-text text-transparent">
                    ${price.toLocaleString()}
                  </span>
                </div>

                {/* Specs Sheet Grid */}
                <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
                  <div className="border-b border-brand-border/30 pb-2">
                    <span className="text-brand-text-muted block text-[10px] uppercase font-bold tracking-wider">VIN</span>
                    <span className="font-mono text-brand-text/90 font-semibold">{vin || 'N/A'}</span>
                  </div>
                  <div className="border-b border-brand-border/30 pb-2">
                    <span className="text-brand-text-muted block text-[10px] uppercase font-bold tracking-wider">Color</span>
                    <span className="text-brand-text/90 font-semibold uppercase">{color || 'N/A'}</span>
                  </div>
                  <div className="border-b border-brand-border/30 pb-2">
                    <span className="text-brand-text-muted block text-[10px] uppercase font-bold tracking-wider">Mileage</span>
                    <span className="text-brand-text/90 font-semibold">{mileage ? `${mileage.toLocaleString()} mi` : 'N/A'}</span>
                  </div>
                  <div className="border-b border-brand-border/30 pb-2">
                    <span className="text-brand-text-muted block text-[10px] uppercase font-bold tracking-wider">Transmission</span>
                    <span className="text-brand-text/90 font-semibold uppercase">{transmission || 'N/A'}</span>
                  </div>
                  <div className="border-b border-brand-border/30 pb-2">
                    <span className="text-brand-text-muted block text-[10px] uppercase font-bold tracking-wider">Fuel Type</span>
                    <span className="text-brand-text/90 font-semibold uppercase">{fuelType || 'N/A'}</span>
                  </div>
                  <div className="border-b border-brand-border/30 pb-2">
                    <span className="text-brand-text-muted block text-[10px] uppercase font-bold tracking-wider">Body Style</span>
                    <span className="text-brand-text/90 font-semibold uppercase">{bodyType || 'N/A'}</span>
                  </div>
                </div>

                {/* Description */}
                {description && (
                  <div className="mt-6">
                    <span className="text-brand-text-muted block text-[10px] uppercase font-bold tracking-wider mb-1.5">Overview</span>
                    <p className="text-xs text-brand-text/80 leading-relaxed font-light">
                      {description}
                    </p>
                  </div>
                )}
              </div>

              {/* Purchase button area */}
              <div className="mt-8 border-t border-brand-border/30 pt-6">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    if (isOutOfStock && hasNearbyStores) {
                      scrollToRecommendations();
                    } else if (!isAuthenticated) {
                      navigate('/login', {
                        state: {
                          from: '/dashboard',
                          selectVehicleId: _id,
                          autoPurchase: true,
                        },
                      });
                    } else {
                      onPurchase(_id);
                    }
                  }}
                  disabled={(isOutOfStock && !hasNearbyStores) || isPurchasing}
                  className={`w-full py-4 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                    isOutOfStock
                      ? hasNearbyStores
                        ? 'bg-brand-red text-white hover:bg-red-600 shadow-xl shadow-brand-red/10 hover:shadow-brand-red/30'
                        : 'bg-brand-card border border-brand-border/60 text-brand-text-muted/40 cursor-not-allowed'
                      : 'bg-brand-red text-white hover:bg-red-600 shadow-xl shadow-brand-red/10 hover:shadow-brand-red/30'
                  }`}
                >
                  {isPurchasing ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Processing Purchase...
                    </>
                  ) : isOutOfStock ? (
                    hasNearbyStores ? 'View Nearby Availability stores' : 'Sold Out'
                  ) : !isAuthenticated ? (
                    'Login to Purchase'
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                        />
                      </svg>
                      Complete Purchase
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </div>

          {/* Embedded Available Nearby recommendations below details / purchase area */}
          <div id="available-nearby">
            <NearbyRecommendations vehicleId={_id} vehicleQuantity={quantity} />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

export default VehicleDetailsModal;
