import React, { useState } from 'react'
import { Heart, Bookmark } from 'lucide-react'

// ✅ import images from src/assets (update names to match your actual files)
import img1 from '../../assets/crypto1.png'
import img2 from '../../assets/mobileFinance.jpg'
import img3 from '../../assets/cryptoflow.jpg'
import img4 from '../../assets/equota.jpg'

// you can add more if you have them
const IMAGES = [img1, img2, img3, img4]

export default function MoreByStatic() {
  const [active, setActive] = useState(-1) // for mobile/touch

  return (
    <section className="mt-12 select-none">
      {/* top title + link */}
      <div className="mb-4 flex items-center justify-between">
        <h4 className="text-lg font-semibold">
          <span className="bg-gradient-to-r from-yellow-200 to-transparent px-1">More by Awsmd</span>
        </h4>
        <button className="text-sm underline underline-offset-4 hover:text-slate-900">
          View profile
        </button>
      </div>

      {/* grid of cards */}
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {IMAGES.map((src, i) => (
          <figure
            key={i}
            className="group relative overflow-hidden rounded-2xl border bg-white p-2 shadow-sm dark:bg-slate-900 transition-all"
            onMouseLeave={() => setActive(-1)}
            onTouchStart={() => setActive(i)} // touch to show buttons
          >
            <img
              src={src}
              alt={`design-${i}`}
              className="h-56 w-full rounded-xl object-cover"
              draggable={false}
            />

            {/* soft bottom fade like Dribbble */}
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-transparent transition-opacity duration-300
                opacity-0 group-hover:opacity-100 ${active === i ? 'opacity-100' : ''}`}
            />

            {/* hover/touch floating action buttons */}
            <div
              className={`absolute inset-x-0 -bottom-10 flex items-center justify-center gap-3 transition-all duration-300
                opacity-0 group-hover:bottom-4 group-hover:opacity-100
                ${active === i ? 'bottom-4 opacity-100' : ''}`}
            >
              <button
                className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-md ring-1 ring-black/10 hover:shadow-lg active:scale-95"
                aria-label="Save"
              >
                <Bookmark className="h-5 w-5 text-slate-700" />
              </button>
              <button
                className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-md ring-1 ring-black/10 hover:shadow-lg active:scale-95"
                aria-label="Like"
              >
                <Heart className="h-5 w-5 text-slate-700" />
              </button>
            </div>
          </figure>
        ))}
      </div>
    </section>
  )
}
