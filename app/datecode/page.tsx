'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import productsData from '../../data/products.json'

// Types
interface StampLocation {
  label: string
  imageFile: string
  description: string
}

interface Product {
  id: string
  modelNumber: string
  name: string
  line: string
  stampLocations: StampLocation[]
  notes: string | null
}

const products: Product[] = productsData as Product[]

// Hiragana <-> Katakana normalization for search
function normalizeKana(str: string): string {
  return str
    .replace(/[ぁ-ゖ]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) + 0x60)
    )
    .toLowerCase()
}

function matchesSearch(product: Product, query: string): boolean {
  if (!query.trim()) return true
  const q = normalizeKana(query)
  const name = normalizeKana(product.name)
  const model = product.modelNumber.toLowerCase()
  const line = normalizeKana(product.line)
  return name.includes(q) || model.includes(q) || line.includes(q)
}

// Placeholder image component
function StampImage({
  src,
  label,
  onClick,
}: {
  src: string
  label: string
  onClick: () => void
}) {
  const [hasError, setHasError] = useState(false)

  if (hasError) {
    return (
      <div
        className="w-full h-48 bg-[#f0ece6] flex flex-col items-center justify-center border border-[#8c8279]/30 rounded cursor-pointer hover:bg-[#e8e4de] transition-colors"
        onClick={onClick}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-2"
        >
          <rect
            x="8"
            y="12"
            width="32"
            height="24"
            rx="3"
            stroke="#8c8279"
            strokeWidth="1.5"
          />
          <circle cx="24" cy="24" r="7" stroke="#8c8279" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="3" fill="#8c8279" />
        </svg>
        <span className="text-[#8c8279] text-sm">{label}</span>
        <span className="text-[#8c8279] text-xs mt-1">画像なし</span>
      </div>
    )
  }

  return (
    <div
      className="w-full h-48 relative cursor-pointer overflow-hidden rounded border border-[#8c8279]/30 hover:border-[#c9a96e] transition-colors group"
      onClick={onClick}
    >
      <img
        src={src}
        alt={label}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        onError={() => setHasError(true)}
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
        <span className="opacity-0 group-hover:opacity-100 text-white text-sm bg-black/50 px-3 py-1 rounded transition-opacity">
          拡大
        </span>
      </div>
    </div>
  )
}

// Modal component
function ImageModal({
  src,
  label,
  onClose,
}: {
  src: string
  label: string
  onClose: () => void
}) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl max-h-full w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white text-3xl hover:text-[#c9a96e] transition-colors z-10"
          aria-label="閉じる"
        >
          ✕
        </button>
        <p className="text-center text-white/70 text-sm mb-3">{label}</p>
        <img
          src={src}
          alt={label}
          className="w-full h-auto max-h-[80vh] object-contain rounded"
        />
      </div>
    </div>
  )
}

// Product card component
function ProductCard({
  product,
  onClick,
}: {
  product: Product
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left bg-white border border-[#e8e4de] rounded-lg p-5 hover:border-[#c9a96e] hover:shadow-md transition-all duration-200 group"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-[#8c8279] font-medium mb-1 tracking-wider uppercase">
            {product.line}
          </p>
          <h3 className="text-[#1a1a1a] font-semibold text-lg leading-snug mb-2 group-hover:text-[#c9a96e] transition-colors">
            {product.name}
          </h3>
          <p className="text-[#8c8279] text-sm font-mono">{product.modelNumber}</p>
        </div>
        <span className="text-[#c9a96e] text-xl mt-1 flex-shrink-0">›</span>
      </div>
      <div className="mt-3 pt-3 border-t border-[#f0ece6]">
        <p className="text-xs text-[#8c8279]">
          刻印箇所: {product.stampLocations.length}ヶ所
        </p>
      </div>
    </button>
  )
}

// Detail view component
function ProductDetail({
  product,
  onBack,
}: {
  product: Product
  onBack: () => void
}) {
  const [modalImage, setModalImage] = useState<{ src: string; label: string } | null>(null)

  return (
    <div>
      {modalImage && (
        <ImageModal
          src={modalImage.src}
          label={modalImage.label}
          onClose={() => setModalImage(null)}
        />
      )}

      <button
        onClick={onBack}
        className="flex items-center gap-2 text-[#8c8279] hover:text-[#c9a96e] transition-colors mb-6 text-sm"
      >
        ‹ 検索結果に戻る
      </button>

      {/* Header */}
      <div className="bg-[#1a1a1a] text-white rounded-lg p-6 mb-6">
        <p className="text-[#c9a96e] text-xs tracking-widest uppercase mb-2">
          {product.line}
        </p>
        <h2 className="text-2xl font-semibold mb-1">{product.name}</h2>
        <p className="text-white/50 font-mono text-sm">{product.modelNumber}</p>
      </div>

      {/* Notes */}
      {product.notes && (
        <div className="bg-[#f5f0e8] border-l-4 border-[#c9a96e] rounded p-4 mb-6">
          <p className="text-xs text-[#8c8279] font-semibold mb-1 uppercase tracking-wider">
            備考
          </p>
          <p className="text-[#1a1a1a] text-sm leading-relaxed">{product.notes}</p>
        </div>
      )}

      {/* Stamp locations */}
      <h3 className="text-[#1a1a1a] font-semibold text-lg mb-4">
        製造刻印の場所
      </h3>
      <div className="space-y-6">
        {product.stampLocations.map((loc, index) => {
          const imgSrc = `/images/${product.id}/${loc.imageFile}`
          return (
            <div
              key={index}
              className="bg-white border border-[#e8e4de] rounded-lg overflow-hidden"
            >
              <div className="p-4 border-b border-[#f0ece6]">
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-[#1a1a1a] text-[#c9a96e] text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                    {index + 1}
                  </span>
                  <h4 className="font-semibold text-[#1a1a1a]">{loc.label}</h4>
                </div>
                <p className="text-[#8c8279] text-sm leading-relaxed ml-8">
                  {loc.description}
                </p>
              </div>
              <div className="p-4">
                <StampImage
                  src={imgSrc}
                  label={loc.label}
                  onClick={() => setModalImage({ src: imgSrc, label: loc.label })}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// Main page
export default function DatecodePage() {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)

  const results = useMemo(
    () => products.filter((p) => matchesSearch(p, query)),
    [query]
  )

  if (selected) {
    return (
      <main className="min-h-screen bg-[#f5f0e8]">
        <header className="bg-[#1a1a1a] py-4 px-6 sticky top-0 z-10">
          <div className="max-w-2xl mx-auto">
            <p className="text-[#c9a96e] text-xs tracking-widest uppercase">
              Louis Vuitton
            </p>
            <h1 className="text-white text-lg font-semibold">製造刻印 検索</h1>
          </div>
        </header>
        <div className="max-w-2xl mx-auto px-4 py-6">
          <ProductDetail product={selected} onBack={() => setSelected(null)} />
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#f5f0e8]">
      <header className="bg-[#1a1a1a] py-6 px-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[#c9a96e] text-xs tracking-widest uppercase">
              Louis Vuitton
            </p>
            <Link
              href="/"
              className="text-white/50 hover:text-white text-xs transition-colors"
            >
              ← メンバー検索へ
            </Link>
          </div>
          <h1 className="text-white text-xl font-semibold mb-4">製造刻印 検索</h1>
          <div className="relative">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="バッグ名・型番で検索（例: スピーディ、M41528）"
              className="w-full bg-white/10 text-white placeholder-white/40 border border-white/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#c9a96e] focus:bg-white/15 transition-colors"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-lg"
                aria-label="クリア"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Result count */}
        <p className="text-[#8c8279] text-sm mb-4">
          {query
            ? `「${query}」の検索結果: ${results.length}件`
            : `全${products.length}モデル`}
        </p>

        {/* Results */}
        {results.length > 0 ? (
          <div className="grid gap-3">
            {results.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onClick={() => setSelected(product)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-[#1a1a1a] font-semibold mb-2">
              該当するモデルが見つかりません
            </p>
            <p className="text-[#8c8279] text-sm leading-relaxed">
              バッグ名（例: スピーディ、ネヴァーフル）や
              <br />
              型番（例: M41528）で検索してください
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
