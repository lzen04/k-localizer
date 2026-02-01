import LanguageSelector from './LanguageSelector'
import { getHeroTranslation } from '../data/languages'

interface HeroSectionProps {
  language: string
  onLanguageChange: (code: string) => void
  onUploadClick?: () => void
  isLoading?: boolean
}

export default function HeroSection({
  language,
  onLanguageChange,
  onUploadClick,
  isLoading,
}: HeroSectionProps) {
  const t = getHeroTranslation(language)

  return (
    <header className="relative bg-kvibe-pink-light pt-12 pb-16 md:pt-16 md:pb-20">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-8 flex justify-center">
          <LanguageSelector selectedCode={language} onSelect={onLanguageChange} />
        </div>

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-kvibe-green-dark mb-4 font-pretendard">
          K-Vibe Localizer
        </h1>
        <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          {t.subtitle}
        </p>

        <button
          type="button"
          onClick={onUploadClick}
          disabled={isLoading}
          className="w-full max-w-md mx-auto mb-4 flex items-center justify-center gap-2 py-4 px-6 rounded-xl border-2 border-dashed border-gray-300 text-gray-500 hover:border-kvibe-green hover:text-kvibe-green-dark hover:bg-white/80 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span className="font-medium">{isLoading ? t.analyzing : t.uploadPrompt}</span>
        </button>

        <a
          href="#upload"
          className="inline-block px-8 py-3 rounded-full bg-kvibe-green text-white font-medium hover:bg-kvibe-green-dark transition-colors shadow-md"
        >
          {t.cta}
        </a>
      </div>
    </header>
  )
}
