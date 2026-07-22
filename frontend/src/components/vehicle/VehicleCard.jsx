import React from 'react';

function VehicleCard({ vehicle, onPurchase, isPurchasing }) {
  const { _id, make, model, category, price, quantity, year, image } = vehicle;
  const isOutOfStock = quantity === 0;

  return (
    <div className="group bg-brand-card/45 backdrop-blur-md border border-brand-border hover:border-brand-red/50 rounded-2xl overflow-hidden shadow-xl hover:shadow-brand-red/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-[360px]">
      {/* Visual top bar / graphic representation */}
      <div className="relative h-32 bg-gradient-to-tr from-slate-950 to-brand-border/20 flex items-center justify-center border-b border-brand-border/50 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={`${make} ${model}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <svg className="w-16 h-16 text-slate-700/60 group-hover:text-brand-red/50 group-hover:scale-110 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124l-.077-1.25V14.25m-18 0h18m-18 0l-1.09-4.36A1.5 1.5 0 013.318 8.25h17.364a1.5 1.5 0 011.458 1.64l-1.09 4.36m-18 0h18m-14.25 0V11.25m3.75 3V11.25m3.75 3V11.25m3.75 3V11.25" />
          </svg>
        )}

        {/* Decorative category badge */}
        {category && (
          <span className="absolute top-3 left-3 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase bg-brand-red/10 text-brand-red border border-brand-red/20 z-10 backdrop-blur-sm">
            {category}
          </span>
        )}

        {/* Decorative stock status badge */}
        <span
          className={`absolute top-3 right-3 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase border z-10 backdrop-blur-sm ${
            isOutOfStock
              ? 'bg-red-500/10 text-red-400 border-red-500/20'
              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
          }`}
        >
          {isOutOfStock ? 'Out of Stock' : `${quantity} Available`}
        </span>
      </div>

      {/* Vehicle Info */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-xl font-bold text-white group-hover:text-brand-red transition-colors truncate">
              {make}
            </h3>
            <span className="text-xs text-brand-muted font-medium">{year}</span>
          </div>
          <p className="text-sm font-semibold text-brand-muted mt-1 truncate">{model}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-brand-border/40 pt-4">
          <div>
            <span className="text-xs text-brand-muted block">Price</span>
            <span className="text-2xl font-black bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              ${price.toLocaleString()}
            </span>
          </div>

          <button
            onClick={() => onPurchase(_id)}
            disabled={isOutOfStock || isPurchasing}
            className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wide uppercase transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
              isOutOfStock
                ? 'bg-brand-surface text-brand-muted cursor-not-allowed border border-brand-border/50'
                : 'bg-brand-red text-white hover:bg-red-500 active:scale-[0.97] hover:shadow-lg hover:shadow-brand-red/20'
            }`}
          >
            {isPurchasing ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing
              </>
            ) : isOutOfStock ? (
              'Sold Out'
            ) : (
              <>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                Purchase
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default VehicleCard;
