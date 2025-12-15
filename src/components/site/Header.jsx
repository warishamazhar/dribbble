import React from 'react'

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b bg-white/80 backdrop-blur dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3">
        <div className="text-2xl font-black tracking-tight">dribble</div>
        <div className="hidden flex-1 items-center md:flex">
          <div className="mx-auto w-full max-w-[520px] rounded-full border bg-slate-50 px-5 py-2 text-sm text-slate-500 shadow-inner">
            What are you looking for?
          </div>
        </div>
        <div className="flex items-center gap-5 text-sm font-medium">
          <button className="hidden md:block">Shots ▾</button>
          <button className="hidden md:block">Explore ▾</button>
          <button className="hidden md:block">Hire Talent ▾</button>
          <button className="rounded-full px-4 py-2">Sign up</button>
          <button className="rounded-full bg-slate-900 px-5 py-2 text-white dark:bg-white dark:text-slate-900">Log in</button>
        </div>
      </div>
    </header>
  )
}
