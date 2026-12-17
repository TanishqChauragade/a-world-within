'use client';

import { X } from 'lucide-react';
import { useWorldStore } from '@/store/useWorldStore';
import AnalyticsDemos from '@/components/analytics/AnalyticsDemos';

export default function DistrictDrawer() {
  const selected = useWorldStore((s) => s.selected);
  const selectLocation = useWorldStore((s) => s.selectLocation);

  if (!selected) return null;

  return (
    <aside className="world-badge fixed bottom-20 right-5 top-20 z-30 w-[min(390px,calc(100vw-2.5rem))] overflow-y-auto rounded-2xl p-6 text-ivory">
      <button
        onClick={() => selectLocation(null)}
        className="absolute right-4 top-4 rounded-full bg-white/10 p-1.5 hover:bg-gold hover:text-midnight"
        aria-label="Close panel"
      >
        <X size={16} />
      </button>

      <div className="mb-1 text-[10px] uppercase tracking-[0.22em] text-gold">{selected.tag}</div>
      <h2 className="font-serif text-3xl font-semibold leading-tight">{selected.name}</h2>
      <p className="mt-2.5 text-sm leading-relaxed text-ivory/85">{selected.body}</p>

      <ul className="mt-4 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-ivory/80">
        {selected.highlights.map((h, i) => (
          <li key={i}>{h}</li>
        ))}
      </ul>

      {selected.demoType && (
        <AnalyticsDemos defaultTab={selected.demoType === 'arima' ? 'arima' : 'kmeans'} />
      )}

      {selected.note && (
        <p className="mt-4 text-xs italic text-sunlight">{selected.note}</p>
      )}
    </aside>
  );
}
