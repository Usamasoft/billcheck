import type { Metadata } from 'next';
import Link from 'next/link';
import BillChecker from '../components/BillChecker';
import FAQ from '../components/FAQ';

export const metadata: Metadata = {
  title: 'SNGPL Gas Bill Check Online | Sui Northern Gas Bill Pakistan',
  description:
    'Check your SNGPL gas bill online in Pakistan. Enter your consumer number and get redirected to the official Sui Northern Gas Pipelines portal instantly. Step-by-step guide included.',
  keywords: [
    'SNGPL bill check online',
    'Sui Northern Gas bill check',
    'gas bill consumer number Pakistan',
    'SNGPL online bill Pakistan',
    'check sui gas bill',
    'SNGPL consumer number',
  ],
  alternates: { canonical: 'https://pakistanbillcheck.com/gas-bill-check' },
  openGraph: {
    title: 'SNGPL Gas Bill Check Online | Pakistan Bill Hub',
    description: 'Check your Sui Northern Gas bill online. Official portal redirect. No data stored.',
    url: 'https://pakistanbillcheck.com/gas-bill-check',
  },
};

const faqItems = [
  {
    question: 'What is my SNGPL consumer number?',
    answer:
      'Your SNGPL consumer number is a unique 10-digit number printed on the top-right or top-left corner of your gas bill. It is labelled as "Consumer No." or "Account No." Every household connected to the Sui Northern Gas network has a unique consumer number.',
  },
  {
    question: 'How do I check my SNGPL gas bill online?',
    answer:
      'To check your SNGPL gas bill online: (1) Select "SNGPL Gas Bill" above, (2) Enter your 10-digit consumer number, (3) Click "Check Bill Now". You will be safely redirected to the official SNGPL bill portal where you can view and download your bill.',
  },
  {
    question: 'What if I lost my gas bill and don\'t know my consumer number?',
    answer:
      'If you don\'t have your consumer number, you can: visit your nearest SNGPL office with your CNIC, call SNGPL helpline 1199, or check previous receipts / emails from SNGPL. Your consumer number is fixed and never changes.',
  },
  {
    question: 'Can I pay my SNGPL bill online?',
    answer:
      'Yes! Once redirected to the official SNGPL portal, you can view your bill details and use online payment options including bank transfers, Easypaisa, JazzCash, and major bank apps that support bill payment.',
  },
  {
    question: 'Why is my gas bill higher than usual?',
    answer:
      'Higher gas bills can be due to: increased consumption in winter months, slab rate increases (consuming more units pushes you into higher rate slabs), meter reading issues, or infrastructure surcharges. Use our bill calculator to estimate your charges.',
  },
  {
    question: 'Is it safe to enter my consumer number here?',
    answer:
      'Absolutely. We do NOT store, log, or transmit your consumer number anywhere. The number you enter is only used to take you to the official SNGPL website. You can verify this in our privacy policy. We are a pure redirect and information service.',
  },
  {
    question: 'What is SNGPL?',
    answer:
      'SNGPL stands for Sui Northern Gas Pipelines Limited. It is one of the two major natural gas utility companies in Pakistan, serving over 7 million consumers in Punjab, Khyber Pakhtunkhwa, and Azad Jammu & Kashmir. SNGPL is a government-owned entity regulated by OGRA.',
  },
  {
    question: 'How do SNGPL gas bill slabs work?',
    answer:
      'SNGPL uses a progressive slab system where you pay more per HHM (Hundred Cubic Meters) as consumption increases. The first 1 HHM has the lowest rate, and consumption above 3 HHM falls in the highest slab. This encourages energy conservation.',
  },
];

export default function GasBillCheckPage() {
  return (
    <>
      {/* JSON-LD Breadcrumb */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pakistanbillcheck.com' },
              { '@type': 'ListItem', position: 2, name: 'SNGPL Gas Bill Check', item: 'https://pakistanbillcheck.com/gas-bill-check' },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-r from-orange-500 to-amber-500 text-white py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2 text-orange-100 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span>SNGPL Gas Bill Check</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 text-sm font-medium mb-4 border border-white/20">
                🔥 Sui Northern Gas Pipelines Limited
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
                SNGPL Gas Bill Check Online
              </h1>
              <p className="text-orange-100 text-lg mb-6 leading-relaxed">
                Check your Sui Northern Gas bill instantly. Enter your consumer number below and get redirected to the official SNGPL portal — safe, fast, and free.
              </p>
              <a
                href="https://billchecker.sngpl.com.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-orange-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-orange-50 transition-colors text-sm"
              >
                Visit Official SNGPL Portal
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
            <div>
              <BillChecker defaultService="sngpl" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <article className="max-w-4xl mx-auto px-4 py-12 md:py-16">

        {/* What is SNGPL */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What is SNGPL?</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            <strong>Sui Northern Gas Pipelines Limited (SNGPL)</strong> is one of Pakistan&apos;s largest gas utility companies, distributing natural gas to millions of residential, commercial, and industrial consumers across Punjab, Khyber Pakhtunkhwa, and Azad Jammu & Kashmir. SNGPL is regulated by the Oil and Gas Regulatory Authority (OGRA) and is listed on the Pakistan Stock Exchange.
          </p>
          <p className="text-gray-600 leading-relaxed">
            SNGPL serves over <strong>7 million consumers</strong> and operates an extensive network of pipelines spanning thousands of kilometers. The utility provides online bill checking services through its official portal at billchecker.sngpl.com.pk.
          </p>
        </section>

        {/* Step by step guide */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Check Your SNGPL Gas Bill Online</h2>
          <div className="space-y-4">
            {[
              {
                step: 1,
                title: 'Find Your Consumer Number',
                desc: 'Locate the 10-digit consumer number (also called Account Number) on your gas bill. It is printed prominently at the top of the bill slip.',
              },
              {
                step: 2,
                title: 'Select SNGPL Gas Bill',
                desc: 'Use the bill checker above and select "SNGPL Gas Bill" from the service dropdown menu.',
              },
              {
                step: 3,
                title: 'Enter Consumer Number',
                desc: 'Type your 10-digit SNGPL consumer number carefully in the input field. Double-check for accuracy.',
              },
              {
                step: 4,
                title: 'Click Check Bill Now',
                desc: "Press the 'Check Bill Now' button. You will be securely redirected to the official SNGPL bill portal in a new tab.",
              },
              {
                step: 5,
                title: 'View and Pay Your Bill',
                desc: 'On the SNGPL portal, you can view your current bill amount, due date, consumption history, and make an online payment.',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 p-5 bg-orange-50 rounded-xl border border-orange-100">
                <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Consumer Number Guide */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Where to Find Your SNGPL Consumer Number</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Your SNGPL consumer number is a <strong>unique 10-digit identifier</strong> assigned to your gas connection. Here&apos;s where you can find it:
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: '📄', title: 'Gas Bill Slip', desc: 'Printed at the top of your monthly gas bill under "Consumer No." or "Account No."' },
              { icon: '📱', title: 'SNGPL App', desc: 'Available in the official SNGPL mobile application under account settings.' },
              { icon: '🏢', title: 'SNGPL Office', desc: 'Visit your nearest SNGPL service center with your CNIC to get your consumer number.' },
              { icon: '📞', title: 'Helpline 1199', desc: 'Call SNGPL helpline 1199 and provide your address details to get your consumer number.' },
            ].map((item) => (
              <div key={item.title} className="card">
                <span className="text-2xl mb-2 block">{item.icon}</span>
                <h3 className="font-bold text-gray-900 mb-1 text-sm">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Gas Slab Rates */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">SNGPL Gas Bill Slab Rates (2024–25)</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            SNGPL uses a progressive slab system for billing residential consumers. The more you consume, the higher the per-unit rate. Here are the approximate rates:
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-orange-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Consumption (HHM)</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Rate per HHM</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { range: '0 – 1.0 HHM', rate: 'PKR 200', cat: 'Low Usage' },
                  { range: '1.0 – 2.0 HHM', rate: 'PKR 400', cat: 'Moderate' },
                  { range: '2.0 – 3.0 HHM', rate: 'PKR 600', cat: 'High Usage' },
                  { range: 'Above 3.0 HHM', rate: 'PKR 1,000', cat: 'Peak Slab' },
                ].map((row) => (
                  <tr key={row.range} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{row.range}</td>
                    <td className="px-4 py-3 text-orange-700 font-semibold">{row.rate}</td>
                    <td className="px-4 py-3 text-gray-500">{row.cat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-gray-400">* Rates are approximate. GST (17%) and fixed charges apply. Use our <Link href="/bill-calculator" className="text-blue-600 underline">bill calculator</Link> for estimates.</p>
        </section>

        {/* Tips */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Tips to Reduce Your Gas Bill</h2>
          <ul className="space-y-3">
            {[
              'Service your gas appliances regularly to ensure efficiency',
              'Use energy-efficient geysers and stoves rated by PNCA',
              'Reduce geyser temperature to 50°C — sufficient for most households',
              'Insulate hot water pipes to reduce heat loss',
              'Monitor your HHM consumption monthly to stay within lower slabs',
              'Report meter issues promptly to avoid estimated billing',
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-3 text-gray-600 text-sm">
                <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {tip}
              </li>
            ))}
          </ul>
        </section>

        {/* Internal links */}
        <section className="p-5 bg-blue-50 rounded-2xl border border-blue-100">
          <h3 className="font-bold text-gray-900 mb-3">Related Tools & Guides</h3>
          <div className="flex flex-wrap gap-3">
            <Link href="/electricity-bill-check" className="btn-secondary py-2 px-4 text-sm">⚡ MEPCO Electricity Guide</Link>
            <Link href="/bill-calculator" className="btn-secondary py-2 px-4 text-sm">🧮 Bill Calculator</Link>
            <Link href="/" className="btn-secondary py-2 px-4 text-sm">🏠 Home</Link>
          </div>
        </section>
      </article>

      <FAQ items={faqItems} title="SNGPL Gas Bill — FAQs" />
    </>
  );
}
