import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-surface px-5 py-24 text-center">
      <div className="max-w-xl">
        <p className="font-label-md text-label-md uppercase tracking-widest text-secondary">
          Error 404
        </p>
        <h1 className="mt-4 text-5xl font-bold leading-tight text-primary">
          Esta página no existe.
        </h1>
        <p className="mt-5 text-lg leading-8 text-on-surface-variant">
          Puede que la dirección haya cambiado o que el enlace ya no esté disponible.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-on-primary"
          >
            Volver al inicio
          </Link>
          <Link
            href="/servicios"
            className="rounded-xl border border-primary px-6 py-3 text-sm font-semibold text-primary"
          >
            Ver servicios
          </Link>
        </div>
      </div>
    </main>
  );
}
