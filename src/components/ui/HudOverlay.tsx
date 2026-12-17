'use client';

import { Sun, Compass, Map, User } from 'lucide-react';
import { useWorldStore } from '@/store/useWorldStore';

export default function HudOverlay() {
  const {
    activeWorld,
    setActiveWorld,
    lighting,
    cycleLighting,
    stamps,
    setShowPassport,
    setShowProfile
  } = useWorldStore();

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="world-badge pointer-events-auto flex items-center gap-3 rounded-full px-4 py-1.5">
          <span className="font-serif text-xl font-bold tracking-wider text-gold">TC.</span>
          <span className="text-xs text-ivory/85">
            {activeWorld === 'physical' ? 'World I · A World Within' : "World II · Inside Tanishq's Mind"}
          </span>
        </div>

        <nav className="pointer-events-auto flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveWorld('physical')}
            className={`rounded-full px-3.5 py-1.5 text-xs transition ${
              activeWorld === 'physical'
                ? 'bg-gold font-semibold text-midnight'
                : 'world-badge text-ivory hover:border-gold'
            }`}
          >
            The World
          </button>
          <button
            onClick={() => setActiveWorld('mind')}
            className={`rounded-full px-3.5 py-1.5 text-xs transition ${
              activeWorld === 'mind'
                ? 'bg-gold font-semibold text-midnight'
                : 'world-badge text-ivory hover:border-gold'
            }`}
          >
            Inside My Mind
          </button>
          <button
            onClick={() => setShowPassport(true)}
            className="world-badge flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs hover:border-gold"
          >
            <Map size={13} /> Passport ({stamps.length}/16)
          </button>
          <button
            onClick={() => setShowProfile(true)}
            className="world-badge flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs hover:border-gold"
          >
            <User size={13} /> Résumé
          </button>
        </nav>
      </div>

      <div className="flex items-end justify-between">
        <div className="world-badge pointer-events-auto flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] text-ivory/80">
          <Compass size={13} className="text-gold" /> Drag to explore · Click a location · Scroll to zoom
        </div>

        <button
          onClick={cycleLighting}
          className="world-badge pointer-events-auto flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs capitalize hover:border-gold"
        >
          <Sun size={13} className="text-sunlight" /> {lighting}
        </button>
      </div>
    </div>
  );
}
