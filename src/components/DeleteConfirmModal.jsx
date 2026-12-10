import React from 'react';
import { Trash2, Loader2 } from 'lucide-react';

export const DeleteConfirmModal = ({ user, onCancel, onConfirm, isDeleting }) => {
  if (!user) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white border border-rose-200 rounded-2xl shadow-2xl p-6 text-slate-900">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-rose-50 flex items-center justify-center shrink-0">
            <Trash2 className="w-5 h-5 text-rose-600" />
          </div>
          <div>
            <h3 className="text-base font-semibold">O'chirishni tasdiqlash</h3>
            <p className="text-sm text-slate-600 mt-1.5">
              Haqiqatan ham <strong>{user.name}</strong> (@{user.username}) foydalanuvchisini o'chirmoqchimisiz?
            </p>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2.5">
          <button type="button" onClick={onCancel} className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-xl">Bekor qilish</button>
          <button type="button" onClick={onConfirm} disabled={isDeleting} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-rose-600 hover:bg-rose-700 rounded-xl">
            {isDeleting && <Loader2 className="w-4 h-4 animate-spin" />}
            Ha, o'chirish
          </button>
        </div>
      </div>
    </div>
  );
};
