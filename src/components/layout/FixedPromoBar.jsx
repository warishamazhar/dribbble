import React, { useEffect, useState } from 'react'

export default function FixedPromoBar() {
  const [visible, setVisible] = useState(false)

  // When the page loads, check if the bar was dismissed before
  useEffect(() => {
    const hidden = localStorage.getItem('promoHidden')
    if (!hidden) {
      setVisible(true)
    }
  }, [])

  const handleClose = () => {
    setVisible(false)
    localStorage.setItem('promoHidden', 'true') // remember choice
  }

  // If not visible, render nothing
  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40">
      <div className="mx-auto max-w-[1400px] px-4">
        <div className="mb-4 rounded-2xl bg-[#0F1021] px-5 py-4 text-white shadow-xl md:flex md:items-center md:justify-between">
          <p className="text-sm md:text-base">
            New clients get $100 off their first payment of $1,000+ to a designer on dribble with code{' '}
            <span className="font-semibold">HELLO100</span> 🎉
          </p>
          <div className="mt-3 flex items-center gap-3 md:mt-0">
            <button className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-white/90">
              Terms Apply
            </button>
            <button
              onClick={handleClose}
              className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white/80 hover:bg-white/20 transition"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
