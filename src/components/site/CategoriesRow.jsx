import React, { useState } from 'react'

// ✅ Import images from src/assets
import illustration from '../../assets/illustration.jpg'
import animation from '../../assets/animation.jpg'
import productDesign from '../../assets/product-design.jpg'
import webDesign from '../../assets/web-design.jpg'
import mobile from '../../assets/mobile.jpg'
import typography from '../../assets/typography.jpg'
import print from '../../assets/print.jpg'
import branding from '../../assets/branding.jpg'

// ✅ Array of all categories with their imported images
const CATS = [
  { label: 'Illustration', img: illustration },
  { label: 'Animation', img: animation },
  { label: 'Product Design', img: productDesign },
  { label: 'Web Design', img: webDesign },
  { label: 'Mobile', img: mobile },
  { label: 'Typography', img: typography },
  { label: 'Print', img: print },
  { label: 'Branding', img: branding },
]

export default function CategoriesRow() {
  const [paused, setPaused] = useState(false)

  return (
    <section className="mt-16 overflow-hidden">
      {/* keyframes for continuous left scroll */}
      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      <div
        className="relative w-full overflow-hidden"
        // 🖱️ pause when hovered
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        // 📱 pause when pressed on touch
        onPointerDown={() => setPaused(true)}
        onPointerUp={() => setPaused(false)}
        onTouchCancel={() => setPaused(false)}
      >
        {/* double the list to make loop seamless */}
        <div
          className="flex w-[200%] gap-6 py-2"
          style={{
            animation: 'scroll-left 25s linear infinite',
            animationPlayState: paused ? 'paused' : 'running',
          }}
        >
          {[...CATS, ...CATS].map((c, i) => (
            <div key={i} className="group w-64 shrink-0">
              <div className="rounded-2xl border bg-white p-2 shadow-sm transition group-hover:shadow-md dark:bg-slate-900">
                <img
                  src={c.img}
                  alt={c.label}
                  className="h-44 w-full rounded-xl object-cover"
                  draggable={false}
                />
              </div>
              <p className="mt-2 text-center text-sm font-medium text-slate-700">
                {c.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-2 text-center text-xs text-slate-500">
        Auto-scroll • hover or press to pause
      </p>
    </section>
  )
}
