import type { Metadata } from 'next';
import Link from 'next/link';
import BillCalculator from '../components/BillCalculator';
import FAQ from '../components/FAQ';

export const metadata: Metadata = {
  title: 'Pakistan Bill Calculator | Electricity & Gas Bill Estimator',
  description:
    'Calculate your MEPCO electricity bill and SNGPL gas bill online. Free Pakistan utility bill calculator using official slab rates. Estimate your monthly charges instantly.',
  keywords: [
    'electricity bill calculator Pakistan',
    'gas bill calculator Pakistan',
    'MEPCO bill calculator',
    'SNGPL gas bill estimate',
    'Pakistan utility bill calculator',
    'electricity units calculator Pakistan',
  ],
  alternates: { canonical: 'https://pakistanbillcheck.com/bill-calculator' },
  openGraph: {
    title: 'Pakistan Electricity & Gas Bill Calculator | Free Online Tool',
    description: 'Estimate your MEPCO electricity and SNGPL gas bills using our free slab-rate calculator.',
    url: 'https://pakistanbillcheck.com/bill-calculator',
  },
};

const faqItems = [
  {
    question: 'How accurate is this bill calculator?',
    answer:
      'Our calculator uses approximate slab rates for MEPCO and SNGPL based on publicly available tariff schedules. The estimate includes energy charges, fixed charges, and GST. However, actual bills may vary due to fuel cost adjustments (FCA), meter rent, TV license fees, and other regulatory surcharges. Use this as a rough guide — always check the official portal for the exact amount.',
  },
  {
    question: 'What is HHM in gas billing?',
    answer:
      'HHM stands for Hundreds of Cubic Meters (also called CCF or 100 cubic feet equivalent). It is the unit SNGPL uses to measure gas consumption. 1 HHM = 100 cubic meters of gas. Your monthly HHM consumption is printed on your gas bill under "Consumption" or "Units".',
  },
  {
    question: 'What are electricity slab rates?',
    answer:
      'Electricity slab rates are a progressive pricing system set by NEPRA. The more electricity you use, the higher rate you pay per unit. For example, using 100 units costs much less per unit than using 500 units. This system encourages energy conservation.',
  },
  {
    question: 'How do I reduce my electricity bill in Pakistan?',
    answer:
      'To reduce your electricity bill: (1) Use energy-efficient appliances with a 5-star rating, (2) Replace old fans with inverter fans, (3) Set AC temperature to 26°C — each degree costs ~6% more, (4) Use LED lights throughout the house, (5) Avoid keeping appliances on standby, (6) Run heavy appliances during off-peak hours (night time).',
  },
  {
    question: 'What is included in the electricity bill estimate?',
    answer:
      'Our estimate includes: energy charges (slab-rate based), fixed monthly charges, fuel cost surcharge (~4%), and GST (17%). It does NOT include: TV license fee, meter rent, electricity duty, quarter adjustment, or arrears. These additional charges typically add PKR 200–500 to your actual bill.',
  },
  {
    question: 'Can I use this calculator for other electricity companies (LESCO, FESCO)?',
    answer:
      'The slab rates we use are based on MEPCO tariffs approved by NEPRA. Since all DISCOs (LESCO, FESCO, PESCO, HESCO, etc.) use NEPRA-approved tariffs that are generally similar, this calculator gives a reasonable estimate for most Pakistani electricity consumers. However, some local surcharges may differ.',
  },
];

const tips = [
  {
    icon: '❄️',
    title: 'AC at 26°C',
    desc: 'Setting your AC to 26°C instead of 20°C can reduce electricity consumption by up to 30%.',
  },
  {
    icon: '💡',
    title: 'LED Lights',
    desc: 'Replacing 60W bulbs with 9W LEDs saves ~85% energy per light with the same brightness.',
  },
  {
    icon: '🌊',
    title: 'Inverter Appliances',
    desc: 'Inverter ACs and refrigerators use 30–50% less electricity than conventional models.',
  },
  {
    icon: '🌡️',
    title: 'Water Heater',
    desc: 'Set geyser temperature to 50°C. Insulating the tank saves 10–15% energy annually.',
  },
  {
    icon: '⏰',
    title: 'Off-Peak Usage',
    desc: 'Running washing machines and dishwashers at night uses the same units but reduces grid load.',
  },
  {
    icon: '🔌',
    title: 'Standby Power',
    desc: 'Unplugging chargers and electronics when not in use saves up to 10% on your bill.',
  },
];

export default function BillCalculatorPage() {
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
              { '@type': 'ListItem', position: 2, name: 'Bill Calculator', item: 'https://pakistanbillcheck.com/bill-calculator' },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 text-purple-100 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span>Bill Calculator</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 text-sm font-medium mb-4 border border-white/20">
            🧮 Free Online Tool
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
            Pakistan Utility Bill Calculator
          </h1>
          <p className="text-purple-100 text-lg mb-6 leading-relaxed max-w-2xl mx-auto">
            Estimate your <strong className="text-white">MEPCO electricity bill</strong> and <strong className="text-white">SNGPL gas bill</strong> before the official bill arrives. Uses current slab rates with full breakdown.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <BillCalculator />
        </div>
      </section>

      {/* SEO Content */}
      <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">

        {/* How slab system works */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How Pakistan&apos;s Utility Bill Slab System Works</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Pakistan uses a <strong>progressive slab-based billing system</strong> for both electricity and gas. This means the cost per unit increases as consumption increases. The system is designed to:
          </p>
          <ul className="space-y-3 text-gray-600">
            {[
              'Protect low-income consumers with subsidized lower slabs',
              'Discourage excessive consumption through higher rates in upper slabs',
              'Generate additional revenue for the utility companies at higher consumption levels',
              'Align with OGRA and NEPRA regulatory frameworks for fair billing',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2">
                <svg className="w-5 h-5 text-purple-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {point}
              </li>
            ))}
          </ul>
        </section>

        {/* Formula section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Electricity Bill Calculation Formula</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Here&apos;s the simplified formula our calculator uses:
          </p>
          <div className="bg-gray-900 text-green-400 p-5 rounded-xl font-mono text-sm overflow-x-auto">
            <p className="text-gray-400 mb-1">// Electricity Bill Formula</p>
            <p>Energy Charges  = Σ (units_in_slab × rate_per_slab)</p>
            <p>Fixed Charges   = PKR 150 (fixed monthly)</p>
            <p>FCA Surcharge   = Energy Charges × 4%</p>
            <p>Subtotal        = Energy + Fixed + FCA</p>
            <p>GST             = Subtotal × 17%</p>
            <p className="text-yellow-400 mt-2">Total Bill      = Subtotal + GST</p>
          </div>
          <p className="mt-3 text-sm text-gray-500">
            Example: If you consumed 250 units, the first 50 are billed at PKR 3.95, next 50 at PKR 7.74, next 100 at PKR 16.00, and last 50 at PKR 23.54.
          </p>
        </section>

        {/* Tips to save */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">6 Ways to Reduce Your Utility Bills in Pakistan</h2>
          <p className="text-gray-500 mb-6">Practical tips to lower your monthly electricity and gas costs</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tips.map((tip) => (
              <div key={tip.title} className="card">
                <span className="text-2xl mb-3 block">{tip.icon}</span>
                <h3 className="font-bold text-gray-900 mb-1 text-sm">{tip.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* When to expect bill */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Your Monthly Bill Cycle</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-purple-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Stage</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Electricity (MEPCO)</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Gas (SNGPL)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { stage: 'Meter Reading',    elec: 'Monthly',         gas: 'Monthly / Bi-monthly' },
                  { stage: 'Bill Generation',  elec: '3–5 days later',  gas: '5–7 days later' },
                  { stage: 'Due Date',         elec: '15 days after bill', gas: '15–20 days after bill' },
                  { stage: 'Late Surcharge',   elec: '10% + FCA',      gas: '10% of outstanding' },
                  { stage: 'Disconnection',    elec: 'After 30 days overdue', gas: 'After 30 days overdue' },
                ].map((row) => (
                  <tr key={row.stage} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{row.stage}</td>
                    <td className="px-4 py-3 text-blue-700">{row.elec}</td>
                    <td className="px-4 py-3 text-orange-700">{row.gas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Internal links */}
        <section className="p-5 bg-purple-50 rounded-2xl border border-purple-100 mb-12">
          <h3 className="font-bold text-gray-900 mb-3">Check Your Actual Bill</h3>
          <p className="text-gray-600 text-sm mb-4">Use our checker to get redirected to the official portal for your exact bill amount.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/gas-bill-check" className="btn-primary py-2.5 px-5 text-sm bg-orange-500 hover:bg-orange-600 focus:ring-orange-400">
              🔥 Check Gas Bill (SNGPL)
            </Link>
            <Link href="/electricity-bill-check" className="btn-primary py-2.5 px-5 text-sm">
              ⚡ Check Electricity Bill (MEPCO)
            </Link>
          </div>
        </section>
      </div>

      <FAQ items={faqItems} title="Bill Calculator — FAQs" />
    </>
  );
}
