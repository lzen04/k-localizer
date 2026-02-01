import { useEffect, useRef, useState, useMemo } from 'react'
import { geoOrthographic, geoPath, geoInterpolate } from 'd3-geo'
import type { FeatureCollection, Geometry } from 'geojson'
import { motion } from 'framer-motion'

const KOREA_COORDS: [number, number] = [127.7669, 35.9078]

const CITIES: Array<{ name: string; coords: [number, number] }> = [
  { name: 'United States', coords: [-74.006, 40.7128] },
  { name: 'United Kingdom', coords: [-0.1276, 51.5074] },
  { name: 'Japan', coords: [139.6917, 35.6895] },
  { name: 'Germany', coords: [13.405, 52.52] },
  { name: 'France', coords: [2.3522, 48.8566] },
  { name: 'Brazil', coords: [-46.6339, -23.5505] },
  { name: 'Australia', coords: [151.2093, -33.8688] },
  { name: 'India', coords: [72.8777, 19.076] },
  { name: 'UAE', coords: [55.2708, 25.2048] },
  { name: 'China', coords: [116.4074, 39.9042] },
  { name: 'Canada', coords: [-79.3832, 43.6532] },
  { name: 'Mexico', coords: [-99.1332, 19.4326] },
  { name: 'South Africa', coords: [28.0473, -26.2041] },
  { name: 'Russia', coords: [37.6173, 55.7558] },
]

const WORLD_GEOJSON_URL =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson'

export default function WorldMapConnections() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = useState({ width: 400, height: 280 })
  const [geography, setGeography] = useState<FeatureCollection | null>(null)

  useEffect(() => {
    fetch(WORLD_GEOJSON_URL)
      .then((res) => res.json())
      .then((data: FeatureCollection) => setGeography(data))
      .catch(() => {
        setGeography({
          type: 'FeatureCollection',
          features: [],
        })
      })
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const updateSize = () => {
      const { width } = el.getBoundingClientRect()
      const globeSize = Math.min(width, 360)
      const h = Math.min(globeSize * 0.78, 280)
      setDimensions((prev) => ({ ...prev, width: globeSize, height: h }))
    }

    updateSize()
    const ro = new ResizeObserver(updateSize)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { projection, path, linePath } = useMemo(() => {
    const size = Math.min(dimensions.width, dimensions.height)
    const radius = size / 2
    const cx = dimensions.width / 2
    const cy = dimensions.height / 2
    const proj = geoOrthographic()
      .center([KOREA_COORDS[0], KOREA_COORDS[1]])
      .scale(radius * 0.95)
      .translate([cx, cy])
      .clipAngle(90)

    const pathGenerator = geoPath().projection(proj)

    const linePathGenerator = (start: [number, number], end: [number, number]) => {
      const interpolate = geoInterpolate(start, end)
      const steps = 48
      const coords: [number, number][] = []
      for (let i = 0; i <= steps; i++) {
        coords.push(interpolate(i / steps))
      }
      const visibleCoords: [number, number][] = []
      const clipR = radius * 0.92
      for (const c of coords) {
        const projected = proj(c)
        if (projected) {
          const dx = projected[0] - cx
          const dy = projected[1] - cy
          if (dx * dx + dy * dy <= clipR * clipR) visibleCoords.push(c)
        }
      }
      if (visibleCoords.length === 0) visibleCoords.push(start)
      visibleCoords.push(end)
      return pathGenerator({
        type: 'LineString',
        coordinates: visibleCoords,
      })
    }

    return {
      projection: proj,
      path: pathGenerator,
      linePath: linePathGenerator,
    }
  }, [dimensions])

  if (!geography) {
    return (
      <div className="w-full bg-white rounded-2xl overflow-hidden" style={{ minHeight: 320 }}>
        <div className="flex items-center justify-center h-80 text-gray-400">지도 로딩 중...</div>
      </div>
    )
  }

  const koreaProjected = projection(KOREA_COORDS)

  return (
    <div ref={containerRef} className="w-full bg-white rounded-2xl overflow-hidden shadow-sm">
      <svg
        width={dimensions.width}
        height={dimensions.height}
        className="w-full h-auto"
        viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <clipPath id="globeClip">
            <circle cx={dimensions.width / 2} cy={dimensions.height / 2} r={Math.min(dimensions.width, dimensions.height) / 2 * 0.95} />
          </clipPath>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#d4a574" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#c9955c" stopOpacity={0.95} />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="1" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* 지구본: 원형 클리핑 */}
        <g clipPath="url(#globeClip)">
        {/* 지도 윤곽선 - 연한 회색 */}
        <g className="geographies">
          {geography.features.map((feature, i) => (
            <path
              key={i}
              d={path(feature as unknown as Geometry) ?? ''}
              fill="#e8e8e8"
              stroke="#d0d0d0"
              strokeWidth={0.5}
              className="transition-colors duration-200"
            />
          ))}
        </g>

        {/* 한국으로 연결되는 곡선 */}
        <g className="connection-lines">
          {CITIES.map((city, i) => (
            <motion.path
              key={city.name}
              d={linePath(city.coords, KOREA_COORDS) ?? ''}
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth={1.2}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{
                pathLength: { duration: 1.2, delay: i * 0.06 },
                opacity: { duration: 0.4, delay: i * 0.06 },
              }}
              style={{ filter: 'url(#glow)' }}
            />
          ))}
        </g>

        {/* 각국 점 */}
        {CITIES.map((city) => {
          const pos = projection(city.coords)
          if (!pos) return null
          return (
            <g key={city.name}>
              <circle
                cx={pos[0]}
                cy={pos[1]}
                r={3}
                fill="#b8956e"
                stroke="#fff"
                strokeWidth={1}
                opacity={0.9}
              />
              <text
                x={pos[0]}
                y={pos[1] - 8}
                textAnchor="middle"
                className="fill-gray-500 text-[10px] font-light"
                style={{ fontFamily: 'inherit' }}
              >
                {city.name}
              </text>
            </g>
          )
        })}

        {/* 한국 점 (강조) */}
        {koreaProjected && (
          <g className="korea-highlight">
            <motion.circle
              cx={koreaProjected[0]}
              cy={koreaProjected[1]}
              r={6}
              fill="#c9955c"
              stroke="#fff"
              strokeWidth={2}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              style={{ filter: 'url(#glow)' }}
            />
            <text
              x={koreaProjected[0]}
              y={koreaProjected[1] - 14}
              textAnchor="middle"
              className="fill-kvibe-green-dark text-sm font-bold"
              style={{ fontFamily: 'inherit' }}
            >
              Korea
            </text>
          </g>
        )}
        </g>
      </svg>
    </div>
  )
}
