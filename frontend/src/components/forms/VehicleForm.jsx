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
    },
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 md:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">
            {isEdit ? 'Edit Vehicle Specifications' : 'Add New Vehicle to Catalog'}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleFormSubmitLocal)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Make */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Make *
              </label>
              <input
                type="text"
                {...register('make', { required: 'Make is required' })}
                className="w-full bg-slate-950/50 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-600 transition-all"
                placeholder="e.g. Toyota"
              />
              {errors.make && (
                <p className="mt-1 text-xs text-red-400">{errors.make.message}</p>
              )}
            </div>

            {/* Model */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Model *
              </label>
              <input
                type="text"
                {...register('model', { required: 'Model is required' })}
                className="w-full bg-slate-950/50 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-600 transition-all"
                placeholder="e.g. Corolla"
              />
              {errors.model && (
                <p className="mt-1 text-xs text-red-400">{errors.model.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Category */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Category
              </label>
              <input
                type="text"
                {...register('category')}
                className="w-full bg-slate-950/50 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-600 transition-all"
                placeholder="e.g. Sedan"
              />
            </div>

            {/* Year */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Year *
              </label>
              <input
                type="number"
                {...register('year', {
                  required: 'Year is required',
                  min: { value: 1886, message: 'Year must be >= 1886' },
                  max: { value: 2100, message: 'Year must be <= 2100' },
                })}
                className="w-full bg-slate-950/50 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-600 transition-all"
                placeholder="e.g. 2023"
              />
              {errors.year && (
                <p className="mt-1 text-xs text-red-400">{errors.year.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* VIN */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                VIN *
              </label>
              <input
                type="text"
                disabled={isEdit}
                {...register('vin', { required: 'VIN is required' })}
                className="w-full bg-slate-950/50 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-600 transition-all disabled:opacity-50"
                placeholder="Unique 17-digit VIN"
              />
              {errors.vin && (
                <p className="mt-1 text-xs text-red-400">{errors.vin.message}</p>
              )}
            </div>

            {/* Price */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Price ($) *
              </label>
              <input
                type="number"
                step="0.01"
                {...register('price', {
                  required: 'Price is required',
                  min: { value: 0.01, message: 'Price must be positive' },
                })}
                className="w-full bg-slate-950/50 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-600 transition-all"
                placeholder="e.g. 24999"
              />
              {errors.price && (
                <p className="mt-1 text-xs text-red-400">{errors.price.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {/* Mileage */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Mileage
              </label>
              <input
                type="number"
                {...register('mileage', {
                  min: { value: 0, message: 'Must be positive' },
                })}
                className="w-full bg-slate-950/50 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-600 transition-all"
                placeholder="0"
              />
              {errors.mileage && (
                <p className="mt-1 text-xs text-red-400">{errors.mileage.message}</p>
              )}
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Quantity *
              </label>
              <input
                type="number"
                {...register('quantity', {
                  required: 'Quantity is required',
                  min: { value: 0, message: 'Cannot be negative' },
                })}
                className="w-full bg-slate-950/50 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2 text-sm text-white placeholder-slate-600 transition-all"
                placeholder="1"
              />
              {errors.quantity && (
                <p className="mt-1 text-xs text-red-400">{errors.quantity.message}</p>
              )}
            </div>

            {/* Status */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                Status *
              </label>
              <select
                {...register('status', { required: 'Status is required' })}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2.5 text-xs text-white transition-all appearance-none"
              >
                <option value="available">Available</option>
                <option value="reserved">Reserved</option>
                <option value="sold">Sold</option>
              </select>
              {errors.status && (
                <p className="mt-1 text-xs text-red-400">{errors.status.message}</p>
              )}
            </div>
          </div>

          {/* Image Upload */}
          <div className="border-t border-slate-800/40 pt-4">
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Vehicle Image
            </label>
            <div className="flex items-center gap-5">
              {/* Preview Box */}
              <div className="w-20 h-20 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center overflow-hidden flex-shrink-0 relative group/preview">
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <svg className="w-8 h-8 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
                )}
              </div>

              {/* Upload Input */}
              <div className="flex-grow">
                <label className="relative cursor-pointer bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-all flex items-center justify-center gap-2 w-max">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <span>Choose Image</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/webp"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
                <p className="mt-1.5 text-[10px] text-slate-500">
                  Supports JPG, JPEG, PNG, WEBP. Max size 5MB.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-8 border-t border-slate-800/40 pt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-800 hover:border-slate-700 bg-slate-950/30 text-slate-400 hover:text-white rounded-xl text-sm font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-sm font-semibold shadow-lg shadow-indigo-600/20 active:scale-95 transition-all flex items-center justify-center gap-1.5"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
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
