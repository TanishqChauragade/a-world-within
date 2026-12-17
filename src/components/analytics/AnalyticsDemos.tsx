'use client';

import { useState } from 'react';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid
} from 'recharts';

const KMEANS_DATA = [
  { x: 18, y: 24, cluster: 'Value Seekers' },
  { x: 22, y: 29, cluster: 'Value Seekers' },
  { x: 25, y: 20, cluster: 'Value Seekers' },
  { x: 52, y: 68, cluster: 'Growth Core' },
  { x: 58, y: 72, cluster: 'Growth Core' },
  { x: 61, y: 61, cluster: 'Growth Core' },
  { x: 84, y: 88, cluster: 'High LTV' },
  { x: 88, y: 81, cluster: 'High LTV' },
  { x: 79, y: 92, cluster: 'High LTV' }
];

const ARIMA_DATA = [
  { m: 'M1', actual: 180, forecast: 185 },
  { m: 'M2', actual: 210, forecast: 206 },
  { m: 'M3', actual: 195, forecast: 202 },
  { m: 'M4', actual: 248, forecast: 241 },
  { m: 'M5', actual: 292, forecast: 288 },
  { m: 'M6', actual: null, forecast: 318 },
  { m: 'M7', actual: null, forecast: 342 }
];

export default function AnalyticsDemos({ defaultTab = 'kmeans' }: { defaultTab?: 'kmeans' | 'arima' }) {
  const [tab, setTab] = useState<'kmeans' | 'arima'>(defaultTab);

  return (
    <div className="mt-4 rounded-xl border border-gold/30 bg-midnight/70 p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-widest text-gold">
          Simulated Interactive Demo
        </span>
        <div className="flex gap-1">
          <button
            onClick={() => setTab('kmeans')}
            className={`rounded-full px-2.5 py-0.5 text-[11px] transition ${
              tab === 'kmeans' ? 'bg-gold text-midnight font-semibold' : 'bg-white/10 text-ivory'
            }`}
          >
            K-Means
          </button>
          <button
            onClick={() => setTab('arima')}
            className={`rounded-full px-2.5 py-0.5 text-[11px] transition ${
              tab === 'arima' ? 'bg-gold text-midnight font-semibold' : 'bg-white/10 text-ivory'
            }`}
          >
            ARIMA
          </button>
        </div>
      </div>

      <div className="h-44 w-full">
        {tab === 'kmeans' ? (
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" />
              <XAxis type="number" dataKey="x" name="Frequency" stroke="#C6A36B" fontSize={10} />
              <YAxis type="number" dataKey="y" name="Spend" stroke="#C6A36B" fontSize={10} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter name="Customers" data={KMEANS_DATA} fill="#E67E22" />
            </ScatterChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={ARIMA_DATA} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="m" stroke="#C6A36B" fontSize={10} />
              <YAxis stroke="#C6A36B" fontSize={10} />
              <Tooltip />
              <Line type="monotone" dataKey="actual" stroke="#F1E6D0" strokeWidth={2} dot={{ r: 3 }} />
              <Line type="monotone" dataKey="forecast" stroke="#E67E22" strokeDasharray="4 4" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
      <p className="mt-1.5 text-[10px] italic text-ivory/60">
        Illustrative sample data — plug in actual project datasets when ready.
      </p>
    </div>
  );
}
