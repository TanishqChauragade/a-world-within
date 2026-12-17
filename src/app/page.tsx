'use client';

import dynamic from 'next/dynamic';
import HudOverlay from '@/components/ui/HudOverlay';
import DistrictDrawer from '@/components/ui/DistrictDrawer';
import { useWorldStore } from '@/store/useWorldStore';
import { LOCATIONS } from '@/data/worldData';
import { X } from 'lucide-react';

const WorldCanvas = dynamic(() => import('@/components/scene/WorldCanvas'), { ssr: false });

export default function HomePage() {
  const { showPassport, setShowPassport, showProfile, setShowProfile, stamps } = useWorldStore();

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-midnight">
      <WorldCanvas />
      <HudOverlay />
      <DistrictDrawer />

      {showPassport && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="world-badge relative max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6">
            <button onClick={() => setShowPassport(false)} className="absolute right-4 top-4 rounded-full bg-white/10 p-1.5">
              <X size={16} />
            </button>
            <h2 className="font-serif text-3xl text-ivory">Explorer&apos;s Passport</h2>
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {LOCATIONS.map((loc) => (
                <div
                  key={loc.id}
                  className={`rounded-xl border p-3 text-xs ${
                    stamps.includes(loc.id)
                      ? 'border-gold bg-gold/15 text-ivory'
                      : 'border-dashed border-white/20 text-ivory/45'
                  }`}
                >
                  <div className="font-semibold">{loc.name}</div>
                  <div className="mt-0.5 text-[10px]">{stamps.includes(loc.id) ? '✓ Collected' : 'Undiscovered'}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showProfile && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="world-badge relative max-h-[84vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 text-ivory">
            <button onClick={() => setShowProfile(false)} className="absolute right-4 top-4 rounded-full bg-white/10 p-1.5">
              <X size={16} />
            </button>
            <div className="text-[10px] uppercase tracking-[0.25em] text-gold">Professional Mode</div>
            <h2 className="font-serif text-3xl">Tanishq Rajendra Chauragade</h2>
            <p className="text-xs text-sunlight">Nagpur, Maharashtra, India · Born 10 July 2003</p>
            <p className="mt-3 text-sm leading-relaxed text-ivory/85">
              B.Sc. (Physics, Mathematics, Computer Science) · 2nd Year MBA in Business Analytics (RTMSSU) · Oracle Cloud Infrastructure AI Foundations Certified.
            </p>
            <h3 className="mt-4 font-serif text-xl text-gold">Experience</h3>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-xs leading-relaxed text-ivory/85">
              <li><strong>Real AI Pvt. Ltd. — Help Mobile App</strong> (Nov 2026–Present): Dallas–Fort Worth on-demand services marketplace. Market research, vendor onboarding, outreach, digital marketing, QA, and App Store/Play Store optimisation.</li>
              <li><strong>Greamio Technologies</strong> (Sep–Nov 2026): Strategic Outreach Intern. B2B cloud outreach (AWS, Azure, GCP). Booked ~20 business meetings.</li>
            </ul>
          </div>
        </div>
      )}
    </main>
  );
}
