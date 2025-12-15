import React from 'react'
import financeImg from '../../assets/finance.jpg' 

export default function ShotPreview() {
  return (
    <section className="mt-8 overflow-hidden rounded-2xl border bg-gradient-to-br from-violet-50 to-fuchsia-50 p-8 dark:from-slate-900 dark:to-slate-900">
  <img
    src={financeImg}
    alt="Finance Dashboard Preview"
    className="w-full rounded-xl object-cover shadow-md"
    draggable={false}
  />
</section>

  )
}
