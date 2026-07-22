import React from 'react';
import { useForm } from 'react-hook-form';

function RestockModal({ vehicle, onSubmit, onClose, isSubmitting }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      quantity: 1,
    },
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-sm">
      <div className="bg-brand-card border border-brand-border/40 rounded-3xl max-w-sm w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-black uppercase text-brand-text tracking-tight">
            Restock Showroom Item
          </h2>
          <button
            onClick={onClose}
            className="text-brand-text-muted hover:text-brand-red transition-colors cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="text-xs text-brand-text-muted mb-6 leading-relaxed">
          Increase inventory stock for{' '}
          <span className="text-brand-text font-bold">
            {vehicle.make} {vehicle.model}
          </span>{' '}
          (VIN: {vehicle.vin}). Current quantity is {vehicle.quantity}.
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit((data) => onSubmit(vehicle._id, data.quantity))}
          className="space-y-5"
        >
          <div>
            <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
              Restock Quantity *
            </label>
            <input
              type="number"
              {...register('quantity', {
                required: 'Quantity is required',
                min: { value: 1, message: 'Quantity must be at least 1' },
                validate: (value) =>
                  Number.isInteger(parseFloat(value)) || 'Quantity must be an integer',
              })}
              className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
              placeholder="e.g. 5"
              min="1"
            />
            {errors.quantity && (
              <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.quantity.message}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-brand-border/50 hover:border-brand-text bg-brand-surface/40 hover:bg-brand-surface/85 text-brand-text-muted hover:text-brand-text rounded-xl text-[10px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 bg-brand-red hover:bg-red-600 disabled:opacity-50 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-brand-red/15 hover:shadow-brand-red/35 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {isSubmitting ? (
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
                  Processing...
                </>
              ) : (
                'Confirm Restock'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RestockModal;
