import React from 'react'

const LINKS = ['For designers','Hire talent','Inspiration','Advertising','Blog','About','Careers','Support']

export default function FooterLinks() {
  return (
    <footer className="mt-16 pb-40">
      <div className="flex flex-wrap items-center justify-between gap-6 border-t pt-8">
        <div className="text-2xl font-black">dribble</div>
        <nav className="flex flex-wrap gap-4 text-sm text-slate-600">
          {LINKS.map(l => <a key={l} className="hover:text-slate-900" href="#">{l}</a>)}
        </nav>
      </div>
    </footer>
  )
}
