import './globals.css';

export const metadata = {
  title: 'Alpha Terminal — Polymarket Analytics',
  description: 'Real-time whale tracking, insider signals, and arbitrage on Polymarket',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
