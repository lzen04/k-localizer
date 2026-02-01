import { useState, useRef, useEffect } from 'react'
import { LANGUAGES } from '../data/languages'

interface LanguageSelectorProps {
  selectedCode: string
  onSelect: (code: string) => void
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}

export default function LanguageSelector({ selectedCode, onSelect }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)

  const selected = LANGUAGES.find((l) => l.code === selectedCode) ?? LANGUAGES[0]
  const filtered = search.trim()
    ? LANGUAGES.filter(
        (l) =>
          l.nativeName.toLowerCase().includes(search.toLowerCase()) ||
          l.code.toLowerCase().includes(search.toLowerCase())
      )
    : LANGUAGES

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-kvibe-green focus:ring-offset-2"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Select language"
      >
        <GlobeIcon className="h-5 w-5 text-kvibe-green" />
        <span>{selected.nativeName}</span>
        <svg
          className={`h-4 w-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div
          className="absolute left-0 right-0 z-50 mt-2 min-w-[280px] origin-top-right rounded-xl border border-gray-200 bg-white py-2 shadow-lg ring-1 ring-black/5"
          role="listbox"
        >
          <div className="px-3 pb-2">
            <input
              type="search"
              placeholder="Search language..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-200 py-2 px-3 text-sm placeholder:text-gray-400 focus:border-kvibe-green focus:outline-none focus:ring-1 focus:ring-kvibe-green"
              autoFocus
            />
          </div>
          <ul className="max-h-[280px] overflow-y-auto">
            {filtered.map((lang) => (
              <li key={lang.code} role="option" aria-selected={lang.code === selectedCode}>
                <button
                  type="button"
                  onClick={() => {
                    onSelect(lang.code)
                    setIsOpen(false)
                    setSearch('')
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm hover:bg-kvibe-pink-light ${
                    lang.code === selectedCode ? 'bg-kvibe-pink/30 font-medium text-kvibe-green-dark' : 'text-gray-700'
                  }`}
                >
                  {lang.nativeName}
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-4 py-3 text-sm text-gray-500">No language found</li>
            )}
          </ul>
        </div>
      )}
    </div>
  )
}
