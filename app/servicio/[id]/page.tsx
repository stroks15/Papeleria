import { notFound } from 'next/navigation';
import ServicioClient from '@/components/ServicioClient';
import { aiServicios } from '@/lib/ai-services';

export function generateStaticParams() {
  return aiServicios.map((servicio) => ({ id: servicio.id }));
}

export default async function ServicioPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const servicio = aiServicios.find((item) => item.id === id);
  if (!servicio) notFound();
  return <ServicioClient servicio={servicio} />;
}
