import type { Metadata } from 'next';
import Link from 'next/link';
import BillChecker from './components/BillChecker';

export const metadata: Metadata = {
  title: 'Check Your Utility Bills Instantly | SNGPL Gas & MEPCO Electricity',
  description:
    'Check SNGPL gas bills and MEPCO electricity bills online in Pakistan. Enter your consumer number and get instantly redirected to the official portal. Free, fast, and 100% safe.',
  alternates: { canonical: 'https://pakistanbillcheck.com' },
};

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Instant Redirect',
    desc: 'One click takes you directly to the official utility portal. Zero waiting, zero hassle.',
    color: 'blue',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: '100% Safe',
    desc: 'We never store or share your consumer number. Only safe, official redirects.',
    color: 'green',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
    title: 'Smart Calculator',
    desc: 'Estimate your electricity and gas bill with our slab-based calculator before paying.',
    color: 'purple',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
    title: 'Helpful Guides',
    desc: 'Step-by-step guides on how to find your consumer number and navigate the portals.',
    color: 'orange',
  },
];

const colorMap: Record<string, string> = {
  blue:   'bg-blue-100 text-blue-600',
  green:  'bg-green-100 text-green-600',
  purple: 'bg-purple-100 text-purple-600',
  orange: 'bg-orange-100 text-orange-600',
};

const quickLinks = [
  {
    href: '/gas-bill-check',
    icon: '🔥',
    title: 'SNGPL Gas Bill Guide',
    desc: 'Step-by-step guide to check your Sui Northern Gas bill online',
    badge: 'Gas',
    badgeColor: 'bg-orange-100 text-orange-700',
  },
  {
    href: '/electricity-bill-check',
    icon: '⚡',
    title: 'MEPCO Electricity Guide',
    desc: 'How to check MEPCO electricity bill and understand your consumer number',
    badge: 'Electricity',
    badgeColor: 'bg-blue-100 text-blue-700',
  },
  {
    href: '/bill-calculator',
    icon: '🧮',
    title: 'Bill Calculator',
    desc: 'Estimate your monthly electricity and gas bill using slab rates',
    badge: 'Tool',
    badgeColor: 'bg-purple-100 text-purple-700',
  },
];

export default function HomePage() {
  return (
    <>
      {/* JSON-LD Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Pakistan Bill Check Hub',
            url: 'https://pakistanbillcheck.com',
            description: 'Check SNGPL gas and MEPCO electricity bills online in Pakistan.',
            potentialAction: {
              '@type': 'SearchAction',
              target: 'https://pakistanbillcheck.com/?q={search_term_string}',
              'query-input': 'required name=search_term_string',
            },
          }),
        }}
      />

      {/* ── HERO ── */}
      <section className="bg-hero text-white py-16 md:py-24 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full" />
          <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-white/5 rounded-full" />
          <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-white/5 rounded-full animate-pulse-slow" />
        </div>

        <div className="max-w-6xl mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: copy */}
            <div className="text-center lg:text-left animate-slide-up">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm font-medium mb-6 border border-white/20">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Free · No Registration · 100% Safe
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-4">
                Check Your Utility Bills{' '}
                <span className="text-yellow-300">Instantly</span>
              </h1>
              <p className="text-blue-100 text-lg md:text-xl mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Gas (SNGPL) · Electricity (MEPCO) · Tools & Guides — all in one place. Enter your consumer number and we&apos;ll redirect you to the official portal.
              </p>
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <Link href="#checker" className="btn-secondary bg-white text-blue-700 border-white hover:bg-blue-50 py-3.5 px-7 text-base">
                  Check Bill Now ↓
                </Link>
                <Link href="/bill-calculator" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border-2 border-white/40 text-white font-semibold hover:bg-white/10 transition-all text-base">
                  Bill Calculator
                </Link>
              </div>

              {/* Trust badges */}
              <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-blue-100">
                {['Official Redirects Only', 'No Data Stored', 'Mobile Friendly'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Checker widget */}
            <div className="animate-fade-in">
              <BillChecker />
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-14 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">Why Use Pakistan Bill Check Hub?</h2>
          <p className="section-subtitle">Fast, safe, and accurate bill checking for all Pakistanis</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f) => (
              <div key={f.title} className="card text-center hover:scale-105 transition-transform duration-200">
                <div className={`w-12 h-12 ${colorMap[f.color]} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  {f.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="section-title">How to Check Your Bill</h2>
          <p className="section-subtitle">3 simple steps — takes less than 30 seconds</p>
          <div className="grid sm:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                step: '01',
                title: 'Select Your Service',
                desc: 'Choose SNGPL Gas Bill or MEPCO Electricity Bill from the dropdown.',
                icon: '🎯',
              },
              {
                step: '02',
                title: 'Enter Consumer Number',
                desc: 'Type your consumer number or reference ID exactly as printed on your bill.',
                icon: '📝',
              },
              {
                step: '03',
                title: 'Get Redirected',
                desc: "Click 'Check Bill Now' and you'll be safely sent to the official portal.",
                icon: '🚀',
              },
            ].map((item, i) => (
              <div key={i} className="relative">
                {i < 2 && (
                  <div className="hidden sm:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-300 to-blue-100 -translate-x-4 z-0" />
                )}
                <div className="card text-center relative z-10">
                  <span className="text-3xl mb-3 block">{item.icon}</span>
                  <span className="inline-block text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-2">
                    Step {item.step}
                  </span>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUICK LINKS / SEO PAGES ── */}
      <section className="py-14 md:py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="section-title">Guides & Tools</h2>
          <p className="section-subtitle">Detailed guides for SNGPL, MEPCO, and bill calculators</p>
          <div className="grid sm:grid-cols-3 gap-5">
            {quickLinks.map((link) => (
              <Link key={link.href} href={link.href} className="card group cursor-pointer hover:border-blue-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{link.icon}</span>
                  <div className="flex-1">
                    <span className={`badge ${link.badgeColor} mb-2`}>{link.badge}</span>
                    <h3 className="font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                      {link.title}
                    </h3>
                    <p className="text-sm text-gray-500">{link.desc}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center text-blue-600 text-sm font-semibold group-hover:gap-2 gap-1 transition-all">
                  Read Guide
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT / SEO CONTENT ── */}
      <section className="py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="prose prose-blue max-w-none">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Pakistan&apos;s #1 Utility Bill Checker Hub
            </h2>
            <div className="text-gray-600 space-y-4 text-base leading-relaxed">
              <p>
                <strong>Pakistan Bill Check Hub</strong> is the fastest and most reliable way to check your utility bills online. Whether you need to verify your <strong>SNGPL gas bill</strong> or <strong>MEPCO electricity bill</strong>, our platform makes it effortless — no login required, no data stored, no scraping.
              </p>
              <p>
                We work with millions of Pakistani households who rely on <strong>Sui Northern Gas Pipelines Limited (SNGPL)</strong> for natural gas and <strong>Multan Electric Power Company (MEPCO)</strong> for electricity. Finding your bill online used to be confusing — our hub simplifies it to just 2 clicks.
              </p>
              <p>
                Our <strong>bill calculator</strong> uses the latest slab rates to give you an estimate of your monthly charges before the bill arrives. This helps with budgeting and ensures you&apos;re never caught off guard.
              </p>
              <p>
                We strictly follow <strong>Google AdSense policies</strong>: no data scraping, no illegal data usage, no storing of personal information. We only redirect users to official government-approved portals.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { value: '2M+', label: 'Monthly Users' },
              { value: '2',   label: 'Official Portals' },
              { value: '100%', label: 'Safe Redirects' },
              { value: '<1s', label: 'Load Time' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-4 bg-blue-50 rounded-2xl">
                <div className="text-2xl font-extrabold text-blue-700">{stat.value}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA STICKY (mobile) ── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white border-t border-gray-200 p-3 shadow-xl">
        <Link href="#checker" className="btn-primary w-full py-3.5 text-base">
          Check My Bill Now →
        </Link>
      </div>
    </>
  );
}
