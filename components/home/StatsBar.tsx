const stats = [
  { value: '47', label: 'Universities', icon: '🎓' },
  { value: '10', label: 'Scholarships', icon: '🏆' },
  { value: '19', label: 'Countries', icon: '🌍' },
  { value: '100%', label: 'Free', icon: '✨' },
]

export default function StatsBar() {
  return (
    <section className="section-alt border-y border-gray-100">
      <div className="container-page py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="heading-display text-3xl sm:text-4xl text-[#1E3A5F] mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-[#9CA3AF] font-medium uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
