import { useState } from 'react'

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
    recommended_style?: { font_size?: string; font_weight?: string; color?: string }
  }>
  extracted_info?: {
    prices?: Array<{ original: string; korean_format: string }>
    dates?: Array<{ original: string; korean_format: string }>
    units?: Array<{ original: string; korean_format: string }>
  }
}

interface ResultSectionProps {
  result: AnalysisResult
  onReset: () => void
}

export default function ResultSection({ result, onReset }: ResultSectionProps) {
  return (
    <section className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-kvibe-green-dark">{result.filename}</h2>
        <button
          type="button"
          onClick={onReset}
          className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors text-sm font-medium"
        >
          새로 분석
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* 왼쪽: 사용자가 첨부한 UI 화면 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/80">
            <span className="text-sm font-medium text-gray-600">원본 스크린샷</span>
          </div>
          <div className="p-4 flex justify-center bg-gray-50/50 min-h-[320px]">
            <img
              src={`data:image/png;base64,${result.original_image}`}
              alt="원본 UI"
              className="max-w-full max-h-[70vh] w-auto h-auto object-contain rounded-lg shadow-sm"
            />
          </div>
        </div>

        {/* 오른쪽: 변경된 한국어 목록 + AI 사고과정 토글 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/80">
            <span className="text-sm font-medium text-gray-600">한국어 현지화 결과</span>
            <span className="ml-2 text-xs text-gray-400">({result.localized_copies?.length ?? 0}개 항목)</span>
          </div>
          <div className="flex-1 overflow-y-auto max-h-[calc(70vh+120px)] p-4 space-y-4">
            {result.localized_copies?.length ? (
              result.localized_copies.map((item, i) => (
                <ResultItem key={i} item={item} index={i + 1} />
              ))
            ) : (
              <p className="text-gray-500 text-sm py-8 text-center">현지화된 항목이 없습니다.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function ResultItem({
  item,
  index,
}: {
  item: AnalysisResult['localized_copies'][0]
  index: number
}) {
  const [thoughtOpen, setThoughtOpen] = useState(false)
  const hasThought = !!(
    item.thought_process?.trim() ||
    item.ux_rationale?.trim() ||
    (item.alternatives?.length ?? 0) > 0
  )

  return (
    <div className="border border-gray-100 rounded-lg overflow-hidden bg-gray-50/30 hover:bg-gray-50/50 transition-colors">
      <div className="p-4">
        <div className="flex items-start gap-2">
          <span className="shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-kvibe-green/20 text-kvibe-green-dark text-xs font-semibold">
            {index}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm text-gray-500 line-clamp-2">{item.original_text}</p>
            <p className="mt-2 font-medium text-kvibe-green-dark">{item.korean_copy}</p>
            {item.element_type && (
              <span className="inline-block mt-1.5 text-xs px-2 py-0.5 rounded bg-kvibe-pink/40 text-kvibe-green-dark">
                {item.element_type}
              </span>
            )}
          </div>
        </div>

        {/* AI 사고과정 토글 */}
        {hasThought && (
          <div className="mt-4 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() => setThoughtOpen((o) => !o)}
              className="flex items-center gap-2 w-full text-left text-sm font-medium text-kvibe-green-dark hover:text-kvibe-green-dark/80"
              aria-expanded={thoughtOpen}
            >
              <span className="shrink-0 w-5 h-5 flex items-center justify-center rounded bg-kvibe-pink/50">
                <svg
                  className={`w-3 h-3 transition-transform ${thoughtOpen ? 'rotate-90' : ''}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              </span>
              <span>AI 사고 과정</span>
            </button>
            {thoughtOpen && (
              <div className="mt-3 pl-7 space-y-3 text-sm text-gray-600">
                {item.thought_process?.trim() && (
                  <div>
                    <p className="font-medium text-gray-700 mb-1">추론</p>
                    <p className="whitespace-pre-wrap bg-white/80 rounded-lg p-3 border border-gray-100">
                      {item.thought_process}
                    </p>
                  </div>
                )}
                {item.ux_rationale?.trim() && (
                  <div>
                    <p className="font-medium text-gray-700 mb-1">UX 근거</p>
                    <p className="whitespace-pre-wrap bg-white/80 rounded-lg p-3 border border-gray-100">
                      {item.ux_rationale}
                    </p>
                  </div>
                )}
                {item.alternatives && item.alternatives.length > 0 && (
                  <div>
                    <p className="font-medium text-gray-700 mb-1">대안 문구</p>
                    <ul className="list-disc list-inside space-y-1 bg-white/80 rounded-lg p-3 border border-gray-100">
                      {item.alternatives.map((alt, j) => (
                        <li key={j}>{alt}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {item.reference?.trim() && (
                  <p className="text-xs text-gray-500">
                    참고: {item.reference}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
