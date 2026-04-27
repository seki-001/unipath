export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-10 h-10">
          <div className="absolute inset-0 border-4 border-gray-200 rounded-full" />
          <div className="absolute inset-0 border-4 border-[#1E3A5F] border-t-transparent rounded-full animate-spin" />
        </div>
        <p className="text-sm text-[#9CA3AF]">Loading...</p>
      </div>
    </div>
  )
}
