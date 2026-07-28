import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

function VehicleForm({ vehicle, onSubmit, onClose, isSubmitting }) {
  const isEdit = !!vehicle;
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(vehicle?.image || '');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Unsupported file type. Only JPG, JPEG, PNG, and WEBP formats are allowed.');
      e.target.value = null;
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size exceeds the 5 MB limit.');
      e.target.value = null;
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleFormSubmitLocal = (data) => {
    onSubmit(data, selectedFile);
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: vehicle || {
      make: '',
      model: '',
      category: '',
      year: new Date().getFullYear(),
      vin: '',
      price: '',
      mileage: 0,
      quantity: 1,
      status: 'available',
      color: '',
      transmission: '',
      fuelType: '',
      bodyType: '',
    },
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/85 backdrop-blur-sm">
      <div className="bg-brand-card border border-brand-border/40 rounded-3xl max-w-xl w-full max-h-[95vh] md:max-h-[90vh] flex flex-col p-6 md:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-black uppercase text-brand-text tracking-tight">
            {isEdit ? 'Edit Vehicle Specifications' : 'Add New Showroom Profile'}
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

        {/* Form */}
        <form onSubmit={handleSubmit(handleFormSubmitLocal)} className="flex flex-col flex-grow min-h-0">
          <div className="flex-grow overflow-y-auto pr-2 space-y-5 mb-4 scrollbar-thin scroll-smooth">
          <div className="grid grid-cols-2 gap-4">
            {/* Make */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Make *
              </label>
              <input
                type="text"
                {...register('make', { required: 'Make is required' })}
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="e.g. Aston Martin"
              />
              {errors.make && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.make.message}</p>
              )}
            </div>

            {/* Model */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Model *
              </label>
              <input
                type="text"
                {...register('model', { required: 'Model is required' })}
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="e.g. Vantage"
              />
              {errors.model && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.model.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Category */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Category
              </label>
              <input
                type="text"
                {...register('category')}
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="e.g. Coupe"
              />
            </div>

            {/* Year */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Year *
              </label>
              <input
                type="number"
                {...register('year', {
                  required: 'Year is required',
                  min: { value: 1886, message: 'Year must be >= 1886' },
                  max: { value: 2100, message: 'Year must be <= 2100' },
                })}
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="e.g. 2024"
              />
              {errors.year && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.year.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* VIN */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                VIN *
              </label>
              <input
                type="text"
                disabled={isEdit}
                {...register('vin', { required: 'VIN is required' })}
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none disabled:opacity-40"
                placeholder="Unique 17-digit VIN"
              />
              {errors.vin && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.vin.message}</p>
              )}
            </div>

            {/* Price */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Price ($) *
              </label>
              <input
                type="number"
                step="0.01"
                {...register('price', {
                  required: 'Price is required',
                  min: { value: 0.01, message: 'Price must be positive' },
                })}
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="e.g. 150000"
              />
              {errors.price && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.price.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {/* Mileage */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Mileage
              </label>
              <input
                type="number"
                {...register('mileage', {
                  min: { value: 0, message: 'Must be positive' },
                })}
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="0"
              />
              {errors.mileage && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.mileage.message}</p>
              )}
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Quantity *
              </label>
              <input
                type="number"
                {...register('quantity', {
                  required: 'Quantity is required',
                  min: { value: 0, message: 'Cannot be negative' },
                })}
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="1"
              />
              {errors.quantity && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.quantity.message}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Status *
              </label>
              <div className="relative">
                <select
                  {...register('status', { required: 'Status is required' })}
                  className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-xs text-brand-text transition-all appearance-none outline-none cursor-pointer"
                >
                  <option value="available">Available</option>
                  <option value="reserved">Reserved</option>
                  <option value="sold">Sold</option>
                </select>
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-brand-text-muted">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {errors.status && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.status.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Color */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Color *
              </label>
              <input
                type="text"
                {...register('color', { required: 'Color is required' })}
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="e.g. Red"
              />
              {errors.color && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.color.message}</p>
              )}
            </div>

            {/* Body Style */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Body Style *
              </label>
              <input
                type="text"
                {...register('bodyType', { required: 'Body Style is required' })}
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="e.g. Sedan"
              />
              {errors.bodyType && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.bodyType.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Transmission */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Transmission *
              </label>
              <input
                type="text"
                {...register('transmission', { required: 'Transmission is required' })}
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="e.g. Automatic"
              />
              {errors.transmission && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.transmission.message}</p>
              )}
            </div>

            {/* Fuel Type */}
            <div>
              <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-2">
                Fuel Type *
              </label>
              <input
                type="text"
                {...register('fuelType', { required: 'Fuel Type is required' })}
                className="w-full bg-brand-bg border border-brand-border/50 focus:border-brand-red focus:ring-2 focus:ring-brand-red/10 rounded-xl px-4 py-2.5 text-sm text-brand-text placeholder-brand-text-muted/40 transition-all outline-none"
                placeholder="e.g. Gasoline"
              />
              {errors.fuelType && (
                <p className="mt-1.5 text-xs text-red-500 font-medium">{errors.fuelType.message}</p>
              )}
            </div>
          </div>

          {/* Image Upload */}
          <div className="border-t border-brand-border/30 pt-5">
            <label className="block text-[10px] font-bold text-brand-text-muted uppercase tracking-widest mb-3">
              Vehicle Image
            </label>
            <div className="flex items-center gap-5">
              {/* Preview Box */}
              <div className="w-20 h-20 rounded-2xl bg-brand-bg border border-brand-border/50 flex items-center justify-center overflow-hidden flex-shrink-0 relative group/preview shadow-inner">
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <svg
                    className="w-7 h-7 text-brand-text-muted/30"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                    />
                  </svg>
                )}
              </div>

              {/* Upload Input */}
              <div className="flex-grow">
                <label className="relative cursor-pointer bg-brand-surface border border-brand-border/50 hover:border-brand-red/40 hover:text-brand-red rounded-xl px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-text-muted transition-all flex items-center justify-center gap-2 w-max shadow-sm">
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
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
                    />
                  </svg>
                  <span>Choose Image</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
                <p className="mt-2 text-[10px] text-brand-text-muted/60">
                  Supports JPG, JPEG, PNG, WEBP. Max size 5MB.
                </p>
              </div>
            </div>
          </div>
        </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-4 border-t border-brand-border/30 pt-4 flex-shrink-0">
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
                  Saving...
                </>
              ) : (
                'Save Specifications'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default VehicleForm;
