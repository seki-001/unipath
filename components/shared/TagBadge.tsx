import clsx from 'clsx'

interface TagBadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'amber' | 'emerald' | 'navy' | 'outline'
  size?: 'sm' | 'md'
  className?: string
}

export default function TagBadge({
  children,
  variant = 'default',
  size = 'sm',
  className,
}: TagBadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center font-medium rounded-full',
        size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm',
        {
          'bg-gray-100 text-gray-700 border border-gray-200': variant === 'default',
          'bg-amber-50 text-amber-700 border border-amber-200': variant === 'amber',
          'bg-emerald-50 text-emerald-700 border border-emerald-200': variant === 'emerald',
          'bg-blue-50 text-[#1E3A5F] border border-blue-200': variant === 'navy',
          'bg-transparent text-gray-600 border border-gray-300': variant === 'outline',
        },
        className
      )}
    >
      {children}
    </span>
  )
}
