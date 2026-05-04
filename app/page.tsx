import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 p-8 text-center">
      <div className="text-5xl">🍽️</div>
      <h1 className="text-3xl font-bold">MenuQR</h1>
      <p className="text-[var(--color-text-muted)] max-w-sm">
        Scannez le QR code sur votre table pour accéder au menu et commander.
      </p>
      <Link
        href="/le-baobab/table-1"
        className="mt-4 px-6 py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold text-sm hover:bg-[var(--color-primary-dark)] transition-colors"
      >
        Demo — Restaurant Le Baobab
      </Link>
      <Link
        href="/admin/le-baobab"
        className="text-sm text-[var(--color-text-muted)] underline underline-offset-4"
      >
        Tableau de bord admin
      </Link>
    </main>
  )
}
