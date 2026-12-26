import React from 'react';

const DeskLoader = ({ progress, statusLabel, visible }) => {
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio desk: ${clamped}%`}
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#0e1418] text-[#f4efe8] transition-opacity duration-500 ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <p className="font-serif text-5xl sm:text-6xl leading-none tracking-tight text-[#f4efe8]">
          Axel
        </p>

        <div className="w-[220px] h-[3px] rounded-full bg-[#22323a] overflow-hidden">
          <div
            className="h-full bg-[#5f9598] rounded-full transition-[width] duration-200 ease-out"
            style={{ width: `${clamped}%` }}
          />
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] tracking-wide text-[#9eb2b8]">
          <span>{statusLabel}</span>
          <span className="text-[#f4efe8] tabular-nums">{clamped}%</span>
        </div>
      </div>
    </div>
  );
};

export default DeskLoader;
