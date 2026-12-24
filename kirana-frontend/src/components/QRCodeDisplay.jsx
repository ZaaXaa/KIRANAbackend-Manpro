import React, { useMemo } from 'react';

/**
 * Deterministic visual QR-style grid for demo tickets (no external image needed).
 */
export default function QRCodeDisplay({ value = 'KIRANA', size = 120 }) {
  const cells = useMemo(() => {
    const grid = 9;
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
      hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
    }
    const items = [];
    for (let r = 0; r < grid; r++) {
      for (let c = 0; c < grid; c++) {
        const isCorner =
          (r < 3 && c < 3) ||
          (r < 3 && c >= grid - 3) ||
          (r >= grid - 3 && c < 3);
        const isCornerInner =
          (r === 1 && c === 1) ||
          (r === 1 && c === grid - 2) ||
          (r === grid - 2 && c === 1);
        const bit = ((hash >>> ((r * grid + c) % 30)) ^ (r * 7 + c * 13)) & 1;
        items.push({ r, c, filled: isCorner ? !isCornerInner : Boolean(bit) });
      }
    }
    return { grid, items };
  }, [value]);

  const cellSize = size / cells.grid;

  return (
    <div className="inline-flex flex-col items-center rounded-xl border border-slate-200 bg-white p-3">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`QR ${value}`}>
        {cells.items.map((cell, idx) =>
          cell.filled ? (
            <rect
              key={idx}
              x={cell.c * cellSize}
              y={cell.r * cellSize}
              width={cellSize - 1}
              height={cellSize - 1}
              rx={1.5}
              fill="#0f172a"
            />
          ) : null
        )}
      </svg>
      <span className="mt-2 font-mono text-[11px] font-bold tracking-wider text-slate-700">
        {value}
      </span>
    </div>
  );
}
