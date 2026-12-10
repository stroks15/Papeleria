import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Página no encontrada | Papelería Arcoíris',
  description: 'La página que buscas no existe en Papelería Arcoíris.',
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-6xl font-black text-tinta">404</p>
      <h1 className="mt-4 text-2xl font-bold text-tinta">Página no encontrada</h1>
      <p className="mt-2 text-sm leading-6 text-tinta/80">
        La página que buscas no existe o se movió. En Papelería Arcoíris puedes
        hacer trámites, usar las herramientas con IA y pedir ayuda al asistente,
        todo gratis.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-tinta px-6 py-3 text-sm font-bold text-white"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
