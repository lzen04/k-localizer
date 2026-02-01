import { forwardRef } from 'react'

interface UploadSectionProps {
  onAnalyze: (file: File) => void
  isLoading: boolean
  error: string | null
}

const UploadSection = forwardRef<HTMLInputElement, UploadSectionProps>(
  function UploadSection({ onAnalyze, isLoading, error }, ref) {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) onAnalyze(file)
      e.target.value = ''
    }

    return (
      <section id="upload" className="py-8">
        <input
          ref={ref}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleChange}
          disabled={isLoading}
          aria-hidden
        />
        {error && <p className="mt-4 text-red-600">{error}</p>}
      </section>
    )
  }
)

export default UploadSection
