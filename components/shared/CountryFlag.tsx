import { countryFlagEmoji } from '@/lib/utils/formatting'

interface CountryFlagProps {
  country: string
  showName?: boolean
  className?: string
}

export default function CountryFlag({ country, showName = true, className = '' }: CountryFlagProps) {
  const flag = countryFlagEmoji(country)
  return (
    <span className={`inline-flex items-center gap-1 ${className}`}>
      <span role="img" aria-label={country}>{flag}</span>
      {showName && <span>{country}</span>}
    </span>
  )
}
