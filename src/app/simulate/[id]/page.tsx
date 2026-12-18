import React from 'react';
import { notFound } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { UniversalWorkspace } from '@/components/UniversalWorkspace';
import { getAlgorithmById, allAlgorithms } from '@/lib/algorithms';
import type { Metadata } from 'next';

interface SimulatePageProps {
  params: Promise<{ id: string }>;
}

export const instant = false;

export async function generateStaticParams() {
  return allAlgorithms.map((algo) => ({
    id: algo.id,
  }));
}

export async function generateMetadata({ params }: SimulatePageProps): Promise<Metadata> {
  const { id } = await params;
  const algo = getAlgorithmById(id);
  if (!algo) {
    return { title: 'Algoritma Tidak Ditemukan - AlgoLab' };
  }
  return {
    title: `${algo.name} – Simulasi Interaktif & Analisis Alur`,
    description: algo.tagline,
  };
}

export default async function SimulatePage({ params }: SimulatePageProps) {
  const { id } = await params;
  const algo = getAlgorithmById(id);

  if (!algo) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#000000] flex flex-col">
      <Navbar />
      <UniversalWorkspace algorithmId={id} />
    </div>
  );
}
