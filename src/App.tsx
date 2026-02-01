import { useRef, useState } from 'react'
import HeroSection from './components/HeroSection'
import UploadSection from './components/UploadSection'
import ResultSection from './components/ResultSection'

interface AnalysisResult {
  status: string
  filename: string
  original_image: string
  localized_copies: Array<{
    original_text: string
    korean_copy: string
    element_type?: string
    thought_process?: string
    ux_rationale?: string
    alternatives?: string[]
    reference?: string
    recommended_style?: {
      font_size?: string
      font_weight?: string
      color?: string
    }
  }>
  extracted_info?: {
    prices?: Array<{ original: string; korean_format: string }>
    dates?: Array<{ original: string; korean_format: string }>
    units?: Array<{ original: string; korean_format: string }>
  }
}

function App() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [language, setLanguage] = useState('en')
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const openFileDialog = () => fileInputRef.current?.click()

  const handleAnalyze = async (file: File) => {
    setIsLoading(true)
    setError(null)

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch('/analyze', {
        method: 'POST',
        body: formData
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail?.message || '분석 중 오류가 발생했습니다.')
      }

      if (data.status === 'error') {
        throw new Error(data.message)
      }

      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setResult(null)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-kvibe-pink-light">
      <HeroSection
        language={language}
        onLanguageChange={setLanguage}
        onUploadClick={openFileDialog}
        isLoading={isLoading}
      />

      <main className="container mx-auto px-4 py-12">
        {!result ? (
          <UploadSection
            ref={fileInputRef}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
            error={error}
          />
        ) : (
          <ResultSection
            result={result}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  )
}

export default App
