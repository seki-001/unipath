'use client'

interface AdSlotProps {
  slot: string
  size: 'rectangle' | 'leaderboard'
  className?: string
}

export default function AdSlot({ slot, size, className = '' }: AdSlotProps) {
  const width = size === 'rectangle' ? 300 : 728
  const height = size === 'rectangle' ? 250 : 90

  if (process.env.NODE_ENV === 'development') {
    return (
      <div
        className={`border-2 border-dashed border-gray-200 bg-gray-50 flex items-center justify-center text-gray-400 text-sm rounded-lg mx-auto ${className}`}
        style={{ width, height, maxWidth: '100%' }}
      >
        Ad — {size} ({width}×{height})
      </div>
    )
  }

  return (
    <div className={`flex justify-center ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width, height }}
        data-ad-client="ca-pub-XXXXXXXX"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  )
}
