import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 – Page Not Found | Pakistan Bill Check Hub',
  description: 'The page you are looking for does not exist.',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <div className="text-8xl font-extrabold text-blue-100 mb-4">404</div>
      <h1 className="text-2xl font-bold text-gray-900 mb-3">Page Not Found</h1>
      <p className="text-gray-500 max-w-sm mb-8">
        The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back to checking your bills.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link href="/" className="btn-primary">Go to Home</Link>
        <Link href="/gas-bill-check" className="btn-secondary">SNGPL Gas Bill</Link>
        <Link href="/electricity-bill-check" className="btn-secondary">MEPCO Electricity</Link>
      </div>
    </div>
  );
}
