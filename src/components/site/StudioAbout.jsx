import React from 'react'

export default function StudioAbout() {
  return (
    <section className="mt-12">
      <div className="flex items-center justify-center gap-6">
        <div className="h-px flex-1 bg-slate-200" />
        <div className="grid place-items-center rounded-full bg-slate-100 p-4 text-xl font-bold">A</div>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <div className="mt-6 text-center">
        <h3 className="text-2xl font-semibold">Awsmd</h3>
        <p className="mt-1 text-slate-600">We Design Products, Interfaces and Brands</p>

        <div className="mt-4 flex items-center justify-center gap-3">
          <button className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">Get in touch</button>
          <button className="rounded-full border px-5 py-2 text-sm font-semibold">Schedule a call</button>
        </div>
      </div>
    </section>
  )
}
