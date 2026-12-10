import React, { useState, useEffect } from 'react';
import { X, MapPin, Loader2 } from 'lucide-react';

export const UserFormModal = ({ isOpen, onClose, onSubmit, initialData, isSubmitting, theme }) => {
  const isEditMode = Boolean(initialData);
  const [formData, setFormData] = useState({ name: '', username: '', email: '', lat: '', lng: '' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setFormData(
        initialData
          ? {
              name: initialData.name || '',
              username: initialData.username || '',
              email: initialData.email || '',
              lat: initialData.address?.geo?.lat || '',
              lng: initialData.address?.geo?.lng || '',
            }
          : { name: '', username: '', email: '', lat: '41.2995', lng: '69.2401' }
      );
      setErrors({});
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const validate = () => {
    const err = {};
    if (!formData.name.trim()) err.name = 'Ism kiritilishi shart';
    if (!formData.username.trim()) err.username = 'Username kiritilishi shart';
    if (!formData.email.trim()) err.email = 'Email kiritilishi shart';
    if (!formData.lat.toString().trim() || isNaN(Number(formData.lat))) err.lat = "To'g'ri Lat kiriting";
    if (!formData.lng.toString().trim() || isNaN(Number(formData.lng))) err.lng = "To'g'ri Lng kiriting";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: formData.name.trim(),
      username: formData.username.trim(),
      email: formData.email.trim(),
      address: {
        ...(initialData?.address || {}),
        geo: { lat: formData.lat.toString().trim(), lng: formData.lng.toString().trim() },
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden text-slate-900">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {isEditMode ? 'Foydalanuvchini tahrirlash' : "Yangi foydalanuvchi qo'shish"}
          </h2>
          <button type="button" onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg">
            <X className="w-4 h-4" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">To'liq ism (Name)</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl" />
            {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Username</label>
              <input type="text" value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl" />
              {errors.username && <p className="text-xs text-rose-600 mt-1">{errors.username}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
              <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl" />
              {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-700 mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-emerald-600" /> Geo koordinatalar (Lat / Lng)
            </label>
            <div className="grid grid-cols-2 gap-4">
              <input type="text" value={formData.lat} onChange={(e) => setFormData({ ...formData, lat: e.target.value })} placeholder="Latitude" className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl font-mono" />
              <input type="text" value={formData.lng} onChange={(e) => setFormData({ ...formData, lng: e.target.value })} placeholder="Longitude" className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl font-mono" />
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-2 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-xl">Bekor qilish</button>
            <button type="submit" disabled={isSubmitting} className={`inline-flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-xl ${theme?.primaryBtn || 'text-white bg-indigo-600'}`}>
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {isEditMode ? 'Saqlash' : "Qo'shish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
