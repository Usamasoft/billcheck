import type { Metadata } from 'next';
import Link from 'next/link';
import BillChecker from '../components/BillChecker';
import FAQ from '../components/FAQ';

export const metadata: Metadata = {
  title: 'MEPCO Electricity Bill Check Online | Pakistan Electricity Bill',
  description:
    'Check your MEPCO electricity bill online in Pakistan. Enter your reference number and get redirected to the official Multan Electric Power Company portal. Step-by-step guide, consumer number help, and troubleshooting.',
  keywords: [
    'MEPCO bill check Pakistan',
    'MEPCO electricity bill online',
    'MEPCO consumer number',
    'Multan Electric Power Company bill',
    'electricity bill check Pakistan',
    'MEPCO online bill payment',
  ],
  alternates: { canonical: 'https://pakistanbillcheck.com/electricity-bill-check' },
  openGraph: {
    title: 'MEPCO Electricity Bill Check Online | Pakistan Bill Hub',
    description: 'Check your MEPCO electricity bill. Official portal redirect. Free guide & consumer number help.',
    url: 'https://pakistanbillcheck.com/electricity-bill-check',
  },
};

const faqItems = [
  {
    question: 'What is a MEPCO reference number?',
    answer:
      'A MEPCO reference number is a unique identifier printed on your electricity bill. It typically appears in the format XX-XXX-XXXX-XXXX (e.g., 01-001-0000-0000). This number is used to look up your current bill on the official MEPCO portal.',
  },
  {
    question: 'How do I check my MEPCO electricity bill online?',
    answer:
      'Select "MEPCO Electricity Bill" above, enter your reference number (from your bill slip), and click "Check Bill Now". You will be redirected to the official MEPCO bill portal where you can view your current bill, due date, and payment history.',
  },
  {
    question: 'What is MEPCO?',
    answer:
      'MEPCO stands for Multan Electric Power Company. It is a distribution company under WAPDA (Water and Power Development Authority) that provides electricity to consumers in South Punjab, Pakistan — including Multan, Bahawalpur, Dera Ghazi Khan, Sahiwal, and surrounding areas.',
  },
  {
    question: 'Why is my MEPCO bill higher this month?',
    answer:
      'Higher electricity bills can result from: additional units consumed (slab rates increase with usage), seasonal changes (summer AC usage), fuel price adjustment (FCA), quarterly tariff adjustments, or meter reading errors. Check your units consumed on the bill and compare to last month.',
  },
  {
    question: 'What is Fuel Cost Adjustment (FCA) on my MEPCO bill?',
    answer:
      'Fuel Cost Adjustment (FCA) is a charge on your electricity bill that varies monthly based on the cost of fuel used to generate electricity. When fuel prices rise, FCA increases. It can be positive (surcharge) or negative (rebate). NEPRA approves all FCA changes.',
  },
  {
    question: 'How can I pay my MEPCO bill online?',
    answer:
      'After viewing your bill on the official MEPCO portal, you can pay through: bank mobile apps (HBL, UBL, MCB, etc.), Easypaisa, JazzCash, 1Bill, bank branches, and Pakistan Post offices. Online payment is available 24/7 through most banking channels.',
  },
  {
    question: 'What should I do if my MEPCO meter reading is wrong?',
    answer:
      'If you believe your meter reading is incorrect: (1) Take a photo of your current meter reading, (2) Lodge a complaint on the MEPCO portal or call helpline 118, (3) A MEPCO representative will be sent to verify. Keep paying the previous month\'s amount to avoid disconnection during the dispute.',
  },
  {
    question: 'How many units should I use to stay in lower electricity slabs?',
    answer:
      'To stay in the lowest slab, use under 50 units/month. For moderate rates, keep consumption between 100–200 units. Above 300 units, significantly higher slab rates apply. Use our bill calculator to see how different consumption levels affect your bill.',
  },
];

export default function ElectricityBillCheckPage() {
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
              { '@type': 'ListItem', position: 2, name: 'MEPCO Electricity Bill Check', item: 'https://pakistanbillcheck.com/electricity-bill-check' },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-2 text-blue-100 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span>MEPCO Electricity Bill Check</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-4 py-1.5 text-sm font-medium mb-4 border border-white/20">
                ⚡ Multan Electric Power Company
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
                MEPCO Electricity Bill Check Online
              </h1>
              <p className="text-blue-100 text-lg mb-6 leading-relaxed">
                Check your MEPCO electricity bill in seconds. Enter your reference number and get safely redirected to the official MEPCO portal — no login required.
              </p>
              <a
                href="https://bill.mepco.com.pk/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-blue-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm"
              >
                Visit Official MEPCO Portal
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
            <div>
              <BillChecker defaultService="mepco" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <article className="max-w-4xl mx-auto px-4 py-12 md:py-16">

        {/* About MEPCO */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About MEPCO — Multan Electric Power Company</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            <strong>Multan Electric Power Company (MEPCO)</strong> is one of the largest electricity distribution companies in Pakistan. It distributes electricity to consumers across South Punjab, covering cities like Multan, Bahawalpur, Dera Ghazi Khan, Muzaffargarh, Sahiwal, and Vehari. MEPCO serves over <strong>7 million consumers</strong> and operates under the Pakistan Electric Power Company (PEPCO).
          </p>
          <p className="text-gray-600 leading-relaxed">
            MEPCO provides an online bill-checking portal where consumers can view their current bills, due dates, payment history, and consumption data. Our tool simplifies this by directing you to the right portal instantly.
          </p>
        </section>

        {/* Step by step */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Check MEPCO Electricity Bill Online</h2>
          <div className="space-y-4">
            {[
              {
                step: 1,
                title: 'Find Your Reference Number',
                desc: 'Locate the reference number on your MEPCO electricity bill. It is usually in the format XX-XXX-XXXX-XXXX and printed in the top section of your bill.',
              },
              {
                step: 2,
                title: 'Select MEPCO Electricity Bill',
                desc: 'Use the bill checker above and click on "MEPCO Electricity Bill" as your service type.',
              },
              {
                step: 3,
                title: 'Enter Reference Number',
                desc: 'Type your MEPCO reference number exactly as it appears on your bill. Include all digits and hyphens.',
              },
              {
                step: 4,
                title: 'Click Check Bill Now',
                desc: "Press 'Check Bill Now'. You'll be instantly redirected to the official MEPCO bill portal in a new tab.",
              },
              {
                step: 5,
                title: 'View Bill Details',
                desc: 'On the MEPCO portal, you can see your current charges, due date, arrears (if any), and payment options.',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 p-5 bg-blue-50 rounded-xl border border-blue-100">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold shrink-0 mt-0.5">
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

        {/* Understanding your bill */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Understanding Your MEPCO Bill</h2>
          <p className="text-gray-600 leading-relaxed mb-5">
            MEPCO electricity bills contain several components. Here&apos;s what each line item means:
          </p>
          <div className="space-y-3">
            {[
              { term: 'Reference Number', def: 'Your unique 14-digit MEPCO identifier used for bill lookup and payments.' },
              { term: 'Units Consumed', def: 'The kilowatt-hours (kWh) of electricity used in the billing period, calculated by subtracting previous reading from current reading.' },
              { term: 'Energy Charges', def: 'The main electricity cost calculated using NEPRA-approved slab rates based on your consumption.' },
              { term: 'Fuel Cost Adjustment (FCA)', def: 'A variable monthly charge/rebate based on the actual cost of fuel used to generate electricity.' },
              { term: 'Electricity Duty (ED)', def: 'A provincial tax levied on electricity consumption, typically around 1.5% in Punjab.' },
              { term: 'GST', def: 'General Sales Tax at 17% applied on energy charges and other components.' },
              { term: 'TV License Fee', def: 'A government-mandated annual fee collected with the electricity bill.' },
              { term: 'Meter Rent', def: 'Monthly rental charge for the electricity meter provided by MEPCO.' },
            ].map((item) => (
              <div key={item.term} className="flex gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 shrink-0" />
                <div>
                  <span className="font-semibold text-gray-900 text-sm">{item.term}: </span>
                  <span className="text-gray-600 text-sm">{item.def}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Electricity Slabs */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">MEPCO Electricity Slab Rates (2024–25)</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            NEPRA sets electricity tariff slabs. Higher consumption means higher per-unit rates:
          </p>
          <div className="overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-blue-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Units (kWh)</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Rate/Unit (PKR)</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">Usage Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { range: '0 – 50',   rate: '3.95',  level: 'Very Low' },
                  { range: '51 – 100', rate: '7.74',  level: 'Low' },
                  { range: '101 – 200',rate: '16.00', level: 'Moderate' },
                  { range: '201 – 300',rate: '23.54', level: 'Above Average' },
                  { range: '301 – 400',rate: '28.17', level: 'High' },
                  { range: '401 – 500',rate: '32.41', level: 'High' },
                  { range: '501 – 600',rate: '35.37', level: 'Very High' },
                  { range: '601 – 700',rate: '38.17', level: 'Very High' },
                  { range: '700+',     rate: '43.00', level: 'Peak' },
                ].map((row) => (
                  <tr key={row.range} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{row.range}</td>
                    <td className="px-4 py-3 text-blue-700 font-semibold">PKR {row.rate}</td>
                    <td className="px-4 py-3 text-gray-500">{row.level}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-gray-400">* GST (17%), FCA, fixed charges, and taxes are added on top. Use our <Link href="/bill-calculator" className="text-blue-600 underline">calculator</Link> for a full estimate.</p>
        </section>

        {/* Troubleshooting */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Troubleshooting — Common Issues</h2>
          <div className="space-y-3">
            {[
              {
                problem: "My reference number isn't working",
                solution: 'Ensure you are entering the complete reference number without spaces. The format is usually XX-XXX-XXXX-XXXX. Try removing hyphens or adding them as per the official portal instructions.',
              },
              {
                problem: 'Bill not showing on MEPCO portal',
                solution: 'MEPCO updates bills after the meter reading date. If you cannot see your bill, it may not be generated yet. Try again in 24–48 hours after your meter reading date.',
              },
              {
                problem: 'Unusual charges on my bill',
                solution: 'Contact MEPCO helpline 118 or visit your nearest MEPCO sub-division office. Bring your last 3 bills for comparison. You can file a formal complaint if the issue is not resolved.',
              },
              {
                problem: 'MEPCO website is down',
                solution: 'The official MEPCO portal occasionally experiences downtime. Try again after a few hours. Alternatively, pay through mobile banking apps (HBL, MCB, etc.) using your reference number — they cache bill data.',
              },
            ].map((item) => (
              <details key={item.problem} className="group border border-gray-200 rounded-xl overflow-hidden">
                <summary className="flex items-center justify-between px-5 py-4 cursor-pointer font-semibold text-gray-900 text-sm hover:bg-gray-50 transition-colors list-none">
                  ⚠️ {item.problem}
                  <svg className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-4 text-gray-600 text-sm leading-relaxed bg-blue-50">
                  ✅ <strong>Solution:</strong> {item.solution}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Internal links */}
        <section className="p-5 bg-orange-50 rounded-2xl border border-orange-100">
          <h3 className="font-bold text-gray-900 mb-3">Related Tools & Guides</h3>
          <div className="flex flex-wrap gap-3">
            <Link href="/gas-bill-check" className="btn-secondary py-2 px-4 text-sm">🔥 SNGPL Gas Guide</Link>
            <Link href="/bill-calculator" className="btn-secondary py-2 px-4 text-sm">🧮 Bill Calculator</Link>
            <Link href="/" className="btn-secondary py-2 px-4 text-sm">🏠 Home</Link>
          </div>
        </section>
      </article>

      <FAQ items={faqItems} title="MEPCO Electricity Bill — FAQs" />
    </>
  );
}
