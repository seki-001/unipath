import ExcelUploader from './ExcelUploader'

export default function UploadPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading-display text-2xl text-[#0D0D0D]">Import Excel Data</h1>
        <p className="text-sm text-[#9CA3AF] mt-1">
          Upload your universities or scholarships Excel file — data is parsed in the browser and upserted to Supabase.
        </p>
      </div>
      <ExcelUploader />
    </div>
  )
}
