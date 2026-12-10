export const THEMES = {
  aurora: {
    id: 'aurora',
    name: 'Aurora Violet',
    isDark: false,
    dot: 'bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500',
    pageBg: 'bg-gradient-to-br from-indigo-50/70 via-slate-50 to-purple-50/70 text-slate-900',
    headerBorder: 'border-indigo-100/80',
    badgeBg: 'bg-indigo-50/90 border-indigo-200/80 text-indigo-700',
    badgeDot: 'bg-indigo-500',
    primaryBtn: 'bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 text-white shadow-md',
    secondaryBtn: 'bg-white/90 hover:bg-indigo-50/60 text-slate-700 border-indigo-200/70',
    cardBg: 'bg-white/90 backdrop-blur-md border-indigo-100/80 shadow-lg',
    tableHeadBg: 'bg-gradient-to-r from-indigo-50/80 via-purple-50/60 to-cyan-50/70 text-indigo-900/70 border-indigo-100/80',
    rowHover: 'hover:bg-indigo-50/50',
    rowDivider: 'divide-indigo-100/60',
    inputBg: 'bg-white/90 border-indigo-200/80 focus:border-indigo-500 text-slate-900',
    usernamePill: 'bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 border border-indigo-200/70',
    geoPill: 'bg-emerald-50/90 hover:bg-emerald-100 text-emerald-700 border-emerald-200/80',
    editBtn: 'text-indigo-600 bg-indigo-50/70 hover:bg-indigo-100 border-indigo-200/80',
    deleteBtn: 'text-rose-600 bg-rose-50/70 hover:bg-rose-100 border-rose-200/80',
    snowColor: 'radial-gradient(circle, #a5b4fc 0%, #818cf8 100%)',
    snowShadow: '0 0 8px rgba(99, 102, 241, 0.45)',
  },
  midnight: {
    id: 'midnight',
    name: 'Midnight Neon',
    isDark: true,
    dot: 'bg-gradient-to-tr from-cyan-400 via-fuchsia-500 to-emerald-400',
    pageBg: 'bg-gradient-to-br from-slate-950 via-indigo-950/95 to-slate-900 text-slate-100',
    headerBorder: 'border-slate-800',
    badgeBg: 'bg-cyan-950/70 border-cyan-500/30 text-cyan-300',
    badgeDot: 'bg-cyan-400',
    primaryBtn: 'bg-gradient-to-r from-cyan-500 via-blue-600 to-fuchsia-600 text-white shadow-lg',
    secondaryBtn: 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border-slate-700/80',
    cardBg: 'bg-slate-900/85 backdrop-blur-md border-slate-800 shadow-2xl',
    tableHeadBg: 'bg-gradient-to-r from-slate-900 via-indigo-950/70 to-slate-900 text-cyan-300/80 border-slate-800',
    rowHover: 'hover:bg-indigo-950/40',
    rowDivider: 'divide-slate-800/80',
    inputBg: 'bg-slate-900/90 border-slate-700/80 focus:border-cyan-400 text-slate-100',
    usernamePill: 'bg-fuchsia-950/60 text-fuchsia-300 border border-fuchsia-500/30',
    geoPill: 'bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border-emerald-500/30',
    editBtn: 'text-cyan-300 bg-cyan-950/60 hover:bg-cyan-900/70 border-cyan-500/30',
    deleteBtn: 'text-rose-300 bg-rose-950/60 hover:bg-rose-900/70 border-rose-500/30',
    snowColor: 'radial-gradient(circle, #ffffff 0%, #67e8f9 100%)',
    snowShadow: '0 0 10px rgba(103, 232, 249, 0.75)',
  },
};

const AVATAR_GRADIENTS = [
  'from-indigo-500 to-purple-600',
  'from-emerald-500 to-teal-600',
  'from-rose-500 to-pink-600',
  'from-amber-500 to-orange-600',
];

export const getAvatarStyle = (name = '') => {
  const code = name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return AVATAR_GRADIENTS[code % AVATAR_GRADIENTS.length];
};

export const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('') || 'U';
