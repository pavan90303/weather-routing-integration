import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SMART BUS – Proactive Route Intelligence & Passenger Safety System',
  description:
    'Advanced Smart Bus web application providing proactive route intelligence, weather forecasts at arrival, traffic delays ahead, disaster alerts, and alternative safe passenger stop recommendations.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-slate-50">
      <body className="h-full bg-slate-50 text-slate-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
};
