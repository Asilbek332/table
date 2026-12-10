import React, { useMemo } from 'react';

export const Snowfall = ({ enabled, theme }) => {
  const snowflakes = useMemo(() => {
    return Array.from({ length: 42 }).map((_, index) => ({
      id: index,
      left: `${Math.random() * 100}%`,
      animationDuration: `${8 + Math.random() * 12}s`,
      animationDelay: `${-(Math.random() * 15)}s`,
      size: `${3 + Math.random() * 5}px`,
      opacity: 0.4 + Math.random() * 0.55,
      drift: `${-20 + Math.random() * 40}px`,
    }));
  }, []);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-40" aria-hidden="true">
      <style>{`
        @keyframes snowfall-drop {
          0% { transform: translateY(-10vh) translateX(0px); }
          50% { transform: translateY(50vh) translateX(var(--drift)); }
          100% { transform: translateY(110vh) translateX(0px); }
        }
        .snowflake-item {
          position: absolute;
          top: -10px;
          border-radius: 9999px;
          animation: snowfall-drop linear infinite;
        }
      `}</style>
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake-item"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            background: theme?.snowColor || 'radial-gradient(circle, #a5b4fc 0%, #818cf8 100%)',
            boxShadow: theme?.snowShadow || '0 0 8px rgba(99, 102, 241, 0.45)',
            animationDuration: flake.animationDuration,
            animationDelay: flake.animationDelay,
            '--drift': flake.drift,
          }}
        />
      ))}
    </div>
  );
};
