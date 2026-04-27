import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-7xl mb-6">🌍</div>
        <h1 className="heading-display text-5xl text-[#1E3A5F] mb-3">404</h1>
        <h2 className="heading-display text-2xl text-[#0D0D0D] mb-4">Page Not Found</h2>
        <p className="text-[#4B5563] mb-8">
          This page doesn&apos;t exist — but your study abroad journey does.
          Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary">
            Go Home
          </Link>
          <Link href="/universities" className="btn-ghost">
            Browse Universities
          </Link>
        </div>
      </div>
    </div>
  )
}
