import React, { useState, useEffect, useRef } from 'react';
import { MapPin, ExternalLink } from 'lucide-react';

export const GeoLocationCell = ({ geo, theme }) => {
  const [openMenu, setOpenMenu] = useState(false);
  const dropdownRef = useRef(null);

  const lat = geo?.lat || '0';
  const lng = geo?.lng || '0';

  const googleMapsUrl = `https://www.google.com/maps?q=${encodeURIComponent(lat)},${encodeURIComponent(lng)}`;
  const yandexMapsUrl = `https://yandex.com/maps/?ll=${encodeURIComponent(lng)},${encodeURIComponent(lat)}&z=12&pt=${encodeURIComponent(lng)},${encodeURIComponent(lat)},pm2rdm`;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setOpenMenu(false);
    };
    if (openMenu) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [openMenu]);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpenMenu((prev) => !prev)}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border rounded-lg transition-colors cursor-pointer ${theme?.geoPill || 'text-emerald-700 bg-emerald-50 border-emerald-200'}`}
      >
        <MapPin className="w-3.5 h-3.5 shrink-0" />
        <span>Location</span>
      </button>

      {openMenu && (
        <div className="absolute left-0 mt-1.5 w-52 bg-white border border-slate-200 rounded-xl shadow-xl z-30 py-1.5 text-slate-900">
          <div className="px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Xaritani tanlang
          </div>
          <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpenMenu(false)} className="flex items-center justify-between px-3 py-2 text-xs font-medium text-slate-700 hover:bg-indigo-50">
            <span>Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
          <a href={yandexMapsUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpenMenu(false)} className="flex items-center justify-between px-3 py-2 text-xs font-medium text-slate-700 hover:bg-rose-50">
            <span>Yandex Maps</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>
      )}
    </div>
  );
};
