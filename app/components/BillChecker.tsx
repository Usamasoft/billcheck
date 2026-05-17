'use client';

import { useState, useEffect } from 'react';

type Service = 'sngpl' | 'mepco' | '';

interface RecentSearch {
  service: Service;
  consumerNo: string;
  timestamp: number;
}

const SERVICES = {
  sngpl: {
    label: 'SNGPL Gas Bill',
    fullName: 'Sui Northern Gas Pipelines Limited',
    url: 'https://billchecker.sngpl.com.pk/',
    placeholder: 'e.g. 1234567890',
    hint: 'Your 10-digit SNGPL consumer number',
    color: 'orange',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
      </svg>
    ),
  },
  mepco: {
    label: 'MEPCO Electricity Bill',
    fullName: 'Multan Electric Power Company',
    url: 'https://bill.mepco.com.pk/',
    placeholder: 'e.g. 01-001-0000-0000',
    hint: 'Your MEPCO reference number from your bill',
    color: 'blue',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
};

export default function BillChecker({ defaultService = '' }: { defaultService?: Service }) {
  const [service, setService]         = useState<Service>(defaultService);
  const [consumerNo, setConsumerNo]   = useState('');
  const [error, setError]             = useState('');
  const [recentSearches, setRecent]   = useState<RecentSearch[]>([]);
  const [copied, setCopied]           = useState(false);

  // Load recent searches
  useEffect(() => {
    try {
      const stored = localStorage.getItem('recentBillSearches');
      if (stored) setRecent(JSON.parse(stored));
    } catch {}
  }, []);

  const saveSearch = (svc: Service, num: string) => {
    try {
      const updated: RecentSearch[] = [
        { service: svc, consumerNo: num, timestamp: Date.now() },
        ...recentSearches.filter((r) => !(r.service === svc && r.consumerNo === num)),
      ].slice(0, 5);
      setRecent(updated);
      localStorage.setItem('recentBillSearches', JSON.stringify(updated));
    } catch {}
  };

  const validate = (): boolean => {
    if (!service) { setError('Please select a service (Gas or Electricity).'); return false; }
    if (!consumerNo.trim()) { setError('Please enter your consumer / reference number.'); return false; }
    if (consumerNo.trim().length < 5) { setError('Consumer number seems too short. Please check and try again.'); return false; }
    setError('');
    return true;
  };

  const handleCheck = () => {
    if (!validate()) return;
    saveSearch(service, consumerNo.trim());
    const portalUrl = SERVICES[service as keyof typeof SERVICES]?.url;
    if (portalUrl) window.open(portalUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(consumerNo).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleCheck();
  };

  const selectedService = service ? SERVICES[service as keyof typeof SERVICES] : null;

  return (
    <div id="checker" className="w-full max-w-xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Card Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
          <h2 className="text-white font-bold text-lg">Check Your Bill</h2>
          <p className="text-blue-100 text-sm mt-0.5">Select service → Enter number → Redirect to official portal</p>
        </div>

        <div className="p-6 space-y-5">
          {/* Step 1: Service Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <span className="inline-flex items-center justify-center w-5 h-5 bg-blue-100 text-blue-700 rounded-full text-xs font-bold mr-2">1</span>
              Select Service
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(Object.entries(SERVICES) as [Service, typeof SERVICES.sngpl][]).map(([key, svc]) => (
                <button
                  key={key}
                  onClick={() => { setService(key); setError(''); }}
                  className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 text-sm font-semibold transition-all duration-200 ${
                    service === key
                      ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm'
                      : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-blue-300 hover:bg-blue-50'
                  }`}
                >
                  {service === key && (
                    <span className="absolute top-2 right-2 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </span>
                  )}
                  <span className={service === key ? 'text-blue-600' : 'text-gray-400'}>{svc.icon}</span>
                  <span className="text-center leading-tight">{svc.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Consumer Number */}
          <div>
            <label htmlFor="consumerNo" className="block text-sm font-semibold text-gray-700 mb-2">
              <span className="inline-flex items-center justify-center w-5 h-5 bg-blue-100 text-blue-700 rounded-full text-xs font-bold mr-2">2</span>
              Consumer / Reference Number
            </label>
            <div className="relative">
              <input
                id="consumerNo"
                type="text"
                value={consumerNo}
                onChange={(e) => { setConsumerNo(e.target.value); setError(''); }}
                onKeyDown={handleKeyDown}
                placeholder={selectedService?.placeholder || 'Enter your consumer number'}
                className="input-field pr-12"
                autoComplete="off"
                inputMode="text"
              />
              {consumerNo && (
                <button
                  onClick={handleCopy}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-blue-600 transition-colors"
                  title="Copy number"
                >
                  {copied ? (
                    <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              )}
            </div>
            {selectedService && (
              <p className="mt-1.5 text-xs text-gray-500 flex items-center gap-1">
                <svg className="w-3.5 h-3.5 text-blue-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {selectedService.hint}
              </p>
            )}
            {error && (
              <p className="mt-2 text-xs text-red-600 flex items-center gap-1 animate-fade-in">
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                {error}
              </p>
            )}
          </div>

          {/* Step 3: Submit */}
          <button
            onClick={handleCheck}
            className="btn-primary w-full py-4 text-base gap-2"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 15.803a7.5 7.5 0 0010.607 10.607z" />
            </svg>
            Check Bill Now
          </button>

          {/* Portal notice */}
          {selectedService && (
            <div className="flex items-start gap-2 p-3 bg-green-50 rounded-xl border border-green-100 animate-fade-in">
              <svg className="w-4 h-4 text-green-600 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <p className="text-xs text-green-700">
                You will be safely redirected to the official <strong>{selectedService.fullName}</strong> portal. We do not store your consumer number.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Recent Searches */}
      {recentSearches.length > 0 && (
        <div className="mt-4 bg-white rounded-xl border border-gray-100 shadow-sm p-4 animate-slide-up">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Recent Searches</h3>
            <button
              onClick={() => { setRecent([]); localStorage.removeItem('recentBillSearches'); }}
              className="text-xs text-gray-400 hover:text-red-500 transition-colors"
            >
              Clear
            </button>
          </div>
          <ul className="space-y-1.5">
            {recentSearches.map((r, i) => (
              <li key={i}>
                <button
                  onClick={() => { setService(r.service); setConsumerNo(r.consumerNo); }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-50 text-left transition-colors group"
                >
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    r.service === 'sngpl' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {r.service === 'sngpl' ? 'Gas' : 'Elec'}
                  </span>
                  <span className="text-sm text-gray-700 font-mono group-hover:text-blue-700 transition-colors">
                    {r.consumerNo}
                  </span>
                  <svg className="w-3.5 h-3.5 text-gray-300 ml-auto group-hover:text-blue-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
