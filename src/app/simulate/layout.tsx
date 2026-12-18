import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Katalog Simulasi Algoritma',
  description:
    'Jelajahi dan pilih modul simulasi interaktif untuk 5 domain informatika: Pathfinding, Data Mining, Machine Learning, NLP, dan Forecasting.',
};

export default function SimulateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <>{children}</>;
}
