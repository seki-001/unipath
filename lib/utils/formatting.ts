export function formatTuition(min: number | null, max: number | null): string {
  if (min === null && max === null) return 'Contact for fees'
  if (min === 0 && max === 0) return 'Free'
  if (min === 0) return `Up to $${max?.toLocaleString()}/yr`
  if (!max || min === max) return `$${min?.toLocaleString()}/yr`
  return `$${min?.toLocaleString()}–$${max?.toLocaleString()}/yr`
}

export function formatDeadline(deadline: string | null): string {
  if (!deadline) return 'Rolling'
  return deadline
}

export function truncatePrograms(programs: string[] | null, max = 3): { visible: string[]; extra: number } {
  if (!programs || programs.length === 0) return { visible: [], extra: 0 }
  const visible = programs.slice(0, max)
  const extra = Math.max(0, programs.length - max)
  return { visible, extra }
}

export function countryFlagEmoji(countryName: string): string {
  const flags: Record<string, string> = {
    'Kenya': '🇰🇪',
    'Nigeria': '🇳🇬',
    'Ghana': '🇬🇭',
    'Uganda': '🇺🇬',
    'Ethiopia': '🇪🇹',
    'Rwanda': '🇷🇼',
    'South Africa': '🇿🇦',
    'Germany': '🇩🇪',
    'Norway': '🇳🇴',
    'Canada': '🇨🇦',
    'Finland': '🇫🇮',
    'Netherlands': '🇳🇱',
    'United Kingdom': '🇬🇧',
    'UK': '🇬🇧',
    'USA': '🇺🇸',
    'United States': '🇺🇸',
    'Australia': '🇦🇺',
    'Turkey': '🇹🇷',
    'Poland': '🇵🇱',
    'Portugal': '🇵🇹',
    'Spain': '🇪🇸',
    'Italy': '🇮🇹',
    'Belgium': '🇧🇪',
    'Egypt': '🇪🇬',
    'Switzerland': '🇨🇭',
    'France': '🇫🇷',
    'Sweden': '🇸🇪',
    'Denmark': '🇩🇰',
    'Japan': '🇯🇵',
    'China': '🇨🇳',
    'India': '🇮🇳',
  }
  return flags[countryName] ?? '🌍'
}
