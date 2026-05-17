'use client';

import { useState, useCallback } from 'react';

// ── Electricity Slab Rates (approximate MEPCO 2024-25) ─────────────────────
type Slab = { max: number; rate: number };
const ELECTRICITY_SLABS: Slab[] = [
  { max: 50,   rate: 3.95  },
  { max: 100,  rate: 7.74  },
  { max: 200,  rate: 16.00 },
  { max: 300,  rate: 23.54 },
  { max: 400,  rate: 28.17 },
  { max: 500,  rate: 32.41 },
  { max: 600,  rate: 35.37 },
  { max: 700,  rate: 38.17 },
  { max: Infinity, rate: 43.00 },
];
const ELECTRICITY_FIXED_CHARGE = 150;   // PKR/month
const ELECTRICITY_GST_RATE     = 0.17;  // 17%
const ELECTRICITY_FC_SURCHARGE = 0.04;  // Fuel cost surcharge ~4%

// ── Gas Slab Rates (approximate SNGPL residential 2024-25) ─────────────────
type GasSlab = { max: number; rate: number };
const GAS_SLABS: GasSlab[] = [
  { max: 1,        rate: 200  },   // 0–1 HHM
  { max: 2,        rate: 400  },   // 1–2 HHM
  { max: 3,        rate: 600  },   // 2–3 HHM
  { max: Infinity, rate: 1000 },   // 3+ HHM
];
const GAS_FIXED_CHARGE = 100; // PKR/month
const GAS_GST_RATE     = 0.17;

function calcElectricity(units: number): {
  energy: number; fixed: number; surcharge: number; gst: number; total: number;
} {
  let energy = 0;
  let prev = 0;
  for (const slab of ELECTRICITY_SLABS) {
    if (units <= prev) break;
    const consumed = Math.min(units, slab.max) - prev;
    energy += consumed * slab.rate;
    prev = slab.max;
  }
  const fixed     = ELECTRICITY_FIXED_CHARGE;
  const surcharge = energy * ELECTRICITY_FC_SURCHARGE;
  const gst       = (energy + fixed + surcharge) * ELECTRICITY_GST_RATE;
  const total     = energy + fixed + surcharge + gst;
  return { energy, fixed, surcharge, gst, total };
}

function calcGas(hhm: number): { energy: number; fixed: number; gst: number; total: number } {
  let energy = 0;
  let prev   = 0;
  for (const slab of GAS_SLABS) {
    if (hhm <= prev) break;
    const consumed = Math.min(hhm, slab.max) - prev;
    energy += consumed * slab.rate;
    prev = slab.max;
  }
  const fixed = GAS_FIXED_CHARGE;
  const gst   = (energy + fixed) * GAS_GST_RATE;
  const total = energy + fixed + gst;
  return { energy, fixed, gst, total };
}

const fmt = (n: number) => `PKR ${Math.round(n).toLocaleString('en-PK')}`;

export default function BillCalculator() {
  const [tab, setTab]               = useState<'electricity' | 'gas'>('electricity');
  const [units, setUnits]           = useState('');
  const [hhm, setHhm]               = useState('');
  const [elecResult, setElecResult] = useState<ReturnType<typeof calcElectricity> | null>(null);
  const [gasResult, setGasResult]   = useState<ReturnType<typeof calcGas> | null>(null);
  const [elecError, setElecError]   = useState('');
  const [gasError, setGasError]     = useState('');

  const handleElecCalc = useCallback(() => {
    const u = parseFloat(units);
    if (!units || isNaN(u) || u < 0) { setElecError('Please enter valid units (e.g. 250).'); return; }
    if (u > 10000)                   { setElecError('Units seem too high. Max 10,000 for estimation.'); return; }
    setElecError('');
    setElecResult(calcElectricity(u));
  }, [units]);

  const handleGasCalc = useCallback(() => {
    const h = parseFloat(hhm);
    if (!hhm || isNaN(h) || h < 0) { setGasError('Please enter valid HHM value (e.g. 2.5).'); return; }
    if (h > 100)                    { setGasError('HHM seems too high. Max 100 for estimation.'); return; }
    setGasError('');
    setGasResult(calcGas(h));
  }, [hhm]);

  return (
    <div className="max-w-2xl mx-auto">
      {/* Tab Switcher */}
      <div className="flex bg-gray-100 rounded-2xl p-1 mb-6">
        {(['electricity', 'gas'] as const).map((t) => (
          <button
            key={t}
            onClick={() => { setTab(t); setElecResult(null); setGasResult(null); }}
            className={`flex-1 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
              tab === t ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t === 'electricity' ? '⚡ Electricity (MEPCO)' : '🔥 Gas (SNGPL)'}
          </button>
        ))}
      </div>

      {/* Electricity Calculator */}
      {tab === 'electricity' && (
        <div className="card animate-fade-in space-y-5">
          <div>
            <h3 className="font-bold text-gray-900 text-lg mb-1">Electricity Bill Estimator</h3>
            <p className="text-sm text-gray-500">Based on approximate MEPCO slab rates (2024–25). Actual bill may vary.</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Units Consumed (kWh)
            </label>
            <input
              type="number"
              min="0"
              value={units}
              onChange={(e) => { setUnits(e.target.value); setElecError(''); setElecResult(null); }}
              onKeyDown={(e) => e.key === 'Enter' && handleElecCalc()}
              placeholder="e.g. 350"
              className="input-field"
            />
            {elecError && <p className="mt-1.5 text-xs text-red-500">{elecError}</p>}
          </div>

          {/* Quick unit presets */}
          <div className="flex flex-wrap gap-2">
            {[100, 200, 300, 500, 700].map((u) => (
              <button
                key={u}
                onClick={() => { setUnits(String(u)); setElecResult(null); setElecError(''); }}
                className="px-3 py-1.5 text-xs rounded-lg bg-blue-50 text-blue-700 font-medium hover:bg-blue-100 transition-colors"
              >
                {u} units
              </button>
            ))}
          </div>

          <button onClick={handleElecCalc} className="btn-primary w-full py-3.5">
            Calculate Electricity Bill
          </button>

          {elecResult && (
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-100 animate-slide-up">
              <p className="text-sm font-semibold text-blue-800 mb-3">Estimated Bill Breakdown</p>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Energy Charges',    value: elecResult.energy },
                  { label: 'Fixed Charges',      value: elecResult.fixed },
                  { label: 'Fuel Cost Surcharge',value: elecResult.surcharge },
                  { label: 'GST (17%)',          value: elecResult.gst },
                ].map((row) => (
                  <li key={row.label} className="flex justify-between text-gray-700">
                    <span>{row.label}</span>
                    <span className="font-medium">{fmt(row.value)}</span>
                  </li>
                ))}
                <li className="flex justify-between font-bold text-blue-900 border-t border-blue-200 pt-2 text-base">
                  <span>Total Estimated</span>
                  <span>{fmt(elecResult.total)}</span>
                </li>
              </ul>
              <p className="mt-3 text-xs text-gray-500">
                * Estimate only. Actual bill includes meter rent, taxes, and other charges. Check official{' '}
                <a href="https://bill.mepco.com.pk/" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                  MEPCO portal
                </a>{' '}
                for exact amount.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Gas Calculator */}
      {tab === 'gas' && (
        <div className="card animate-fade-in space-y-5">
          <div>
            <h3 className="font-bold text-gray-900 text-lg mb-1">Gas Bill Estimator</h3>
            <p className="text-sm text-gray-500">Based on approximate SNGPL residential rates (2024–25). Actual bill may vary.</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Gas Consumption (HHM — Hundreds of Cubic Meters)
            </label>
            <input
              type="number"
              min="0"
              step="0.1"
              value={hhm}
              onChange={(e) => { setHhm(e.target.value); setGasError(''); setGasResult(null); }}
              onKeyDown={(e) => e.key === 'Enter' && handleGasCalc()}
              placeholder="e.g. 2.5"
              className="input-field"
            />
            {gasError && <p className="mt-1.5 text-xs text-red-500">{gasError}</p>}
            <p className="mt-1.5 text-xs text-gray-500">HHM is printed on your SNGPL gas bill under "Consumption".</p>
          </div>

          {/* Quick HHM presets */}
          <div className="flex flex-wrap gap-2">
            {[0.5, 1, 2, 3, 5].map((h) => (
              <button
                key={h}
                onClick={() => { setHhm(String(h)); setGasResult(null); setGasError(''); }}
                className="px-3 py-1.5 text-xs rounded-lg bg-orange-50 text-orange-700 font-medium hover:bg-orange-100 transition-colors"
              >
                {h} HHM
              </button>
            ))}
          </div>

          <button onClick={handleGasCalc} className="btn-primary w-full py-3.5 bg-orange-500 hover:bg-orange-600 focus:ring-orange-400">
            Calculate Gas Bill
          </button>

          {gasResult && (
            <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-5 border border-orange-100 animate-slide-up">
              <p className="text-sm font-semibold text-orange-800 mb-3">Estimated Bill Breakdown</p>
              <ul className="space-y-2 text-sm">
                {[
                  { label: 'Gas Consumption Charges', value: gasResult.energy },
                  { label: 'Fixed Charges',            value: gasResult.fixed },
                  { label: 'GST (17%)',                value: gasResult.gst },
                ].map((row) => (
                  <li key={row.label} className="flex justify-between text-gray-700">
                    <span>{row.label}</span>
                    <span className="font-medium">{fmt(row.value)}</span>
                  </li>
                ))}
                <li className="flex justify-between font-bold text-orange-900 border-t border-orange-200 pt-2 text-base">
                  <span>Total Estimated</span>
                  <span>{fmt(gasResult.total)}</span>
                </li>
              </ul>
              <p className="mt-3 text-xs text-gray-500">
                * Estimate only. Actual bill may include infrastructure cess, meter rent, and other charges. Check official{' '}
                <a href="https://billchecker.sngpl.com.pk/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
                  SNGPL portal
                </a>{' '}
                for exact amount.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Slab Reference */}
      <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
        <h4 className="font-semibold text-gray-700 text-sm mb-3">
          {tab === 'electricity' ? 'MEPCO Electricity Slab Rates (Approximate)' : 'SNGPL Gas Slab Rates (Approximate)'}
        </h4>
        {tab === 'electricity' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-gray-600">
              <thead>
                <tr className="text-left border-b border-gray-200">
                  <th className="pb-2 font-semibold">Units</th>
                  <th className="pb-2 font-semibold text-right">Rate/Unit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ['0 – 50',   'PKR 3.95'],
                  ['51 – 100', 'PKR 7.74'],
                  ['101 – 200','PKR 16.00'],
                  ['201 – 300','PKR 23.54'],
                  ['301 – 400','PKR 28.17'],
                  ['401 – 500','PKR 32.41'],
                  ['501 – 600','PKR 35.37'],
                  ['601 – 700','PKR 38.17'],
                  ['700+',     'PKR 43.00'],
                ].map(([range, rate]) => (
                  <tr key={range}>
                    <td className="py-1.5">{range}</td>
                    <td className="py-1.5 text-right font-medium text-blue-700">{rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-gray-600">
              <thead>
                <tr className="text-left border-b border-gray-200">
                  <th className="pb-2 font-semibold">HHM Range</th>
                  <th className="pb-2 font-semibold text-right">Rate/HHM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  ['0 – 1 HHM', 'PKR 200'],
                  ['1 – 2 HHM', 'PKR 400'],
                  ['2 – 3 HHM', 'PKR 600'],
                  ['3+ HHM',    'PKR 1,000'],
                ].map(([range, rate]) => (
                  <tr key={range}>
                    <td className="py-1.5">{range}</td>
                    <td className="py-1.5 text-right font-medium text-orange-700">{rate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <p className="text-xs text-gray-400 mt-2">Rates are approximate and may change. Always verify with official portals.</p>
      </div>
    </div>
  );
}
