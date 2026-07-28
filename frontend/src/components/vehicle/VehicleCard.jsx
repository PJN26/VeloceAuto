import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

function VehicleCard({ vehicle, onPurchase, isPurchasing, onSelect }) {
  const { _id, make, model, category, price, quantity, year, image } = vehicle;
  const isOutOfStock = quantity === 0;
  const [hasNearbyStores, setHasNearbyStores] = useState(false);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOutOfStock) {
      setHasNearbyStores(false);
      return;
    }
    let isMounted = true;
    api.get(`/vehicles/${_id}/nearby`)
      .then((response) => {
        if (isMounted && response.data?.success) {
          const { sameCars = [], similarCars = [] } = response.data.data;
          if (sameCars.length > 0 || similarCars.length > 0) {
            setHasNearbyStores(true);
          }
        }
      })
      .catch(() => {
        // Silently fail
      });
    return () => {
      isMounted = false;
    };
  }, [_id, isOutOfStock]);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      onClick={onSelect}
      className="group bg-brand-card/40 backdrop-blur-md border border-brand-border/40 hover:border-brand-red/45 rounded-3xl overflow-hidden shadow-xl hover:shadow-brand-red/5 transition-colors transition-shadow duration-300 flex flex-col justify-between h-[400px] cursor-pointer"
    >
      {/* Premium Visual Header */}
      <div className="relative h-44 bg-gradient-to-tr from-zinc-950 to-brand-border/30 flex items-center justify-center border-b border-brand-border/30 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={`${make} ${model}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        ) : (
          <svg
            className="w-14 h-14 text-brand-text-muted/30 group-hover:text-brand-red/30 group-hover:scale-110 transition-all duration-300"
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

        {/* Decorative category badge */}
        {category && (
          <span className="absolute top-4 left-4 px-2.5 py-0.5 rounded-lg text-[9px] font-bold tracking-widest uppercase bg-brand-bg/60 text-brand-red border border-brand-red/20 z-10 backdrop-blur-md">
            {category}
          </span>
        )}

        {/* Decorative stock status badge */}
        <span
          className={`absolute top-4 right-4 px-2.5 py-0.5 rounded-lg text-[9px] font-bold tracking-widest uppercase border z-10 backdrop-blur-md ${isOutOfStock
            ? 'bg-red-500/10 text-red-500 border-red-500/20'
            : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
            }`}
        >
          {isOutOfStock ? 'Sold Out' : `${quantity} Available`}
        </span>
      </div>

      {/* Vehicle details */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-baseline gap-2">
            <h3 className="text-lg font-black text-brand-text group-hover:text-brand-red transition-colors truncate uppercase tracking-tight">
              {make}
            </h3>
            <span className="text-[10px] text-brand-text-muted font-mono tracking-widest">
              {year}
            </span>
          </div>
          <p className="text-xs font-semibold text-brand-text-muted mt-1 uppercase tracking-wider truncate">
            {model}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-brand-border/30 pt-4">
          <div>
            <span className="text-[9px] text-brand-text-muted uppercase tracking-widest block font-bold mb-0.5">
              Showroom Value
            </span>
            <span className="text-xl font-black bg-gradient-to-r from-brand-text to-brand-text-muted bg-clip-text text-transparent">
              ${price.toLocaleString()}
            </span>
          </div>

          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={(e) => {
              e.stopPropagation();
              if (isOutOfStock && hasNearbyStores) {
                onSelect();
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
            className={`px-4 py-2.5 rounded-xl text-[10px] font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${isOutOfStock
              ? hasNearbyStores
                ? 'bg-brand-red text-white hover:bg-red-600 shadow-lg shadow-brand-red/15 hover:shadow-brand-red/35'
                : 'bg-brand-surface border border-brand-border/40 text-brand-text-muted/40 cursor-not-allowed'
              : 'bg-brand-red text-white hover:bg-red-600 shadow-lg shadow-brand-red/15 hover:shadow-brand-red/35'
              }`}
          >
            {isPurchasing ? (
              <>
                <svg
                  className="animate-spin h-3.5 w-3.5 text-white"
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
                Processing
              </>
            ) : isOutOfStock ? (
              hasNearbyStores ? 'View Nearby' : 'Sold Out'
            ) : !isAuthenticated ? (
              'Login to Purchase'
            ) : (
              <>
                <svg
                  className="w-3.5 h-3.5"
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
                Purchase
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default VehicleCard;
