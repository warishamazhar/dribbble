import React from 'react'
import { Heart, Bookmark, CalendarDays, Mail, Globe } from 'lucide-react'
import ronaldo from '../../assets/RonaldoOlsen.png'

export default function TitleAuthor() {
  return (
    <section className="py-8">
      <h1 className="text-3xl font-semibold">Talkeer - Finance Bank Dashboard</h1>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={ronaldo} alt="Ronaldo Olsen" className="h-12 w-12 rounded-full object-cover" />
          <div>
            <p className="text-base font-bold">Ronald Olsen for Awsmd</p>
            <div className="mt-1 flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <span className="text-emerald-600">Available for work</span>
              <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4" /> info@awsmd.com</span>
              <span className="inline-flex items-center gap-2"><Globe className="h-4 w-4" /> awsmd.com</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="grid h-10 w-10 place-items-center rounded-full border"><Heart className="h-4 w-4" /></button>
          <button className="grid h-10 w-10 place-items-center rounded-full border"><Bookmark className="h-4 w-4" /></button>
          <button className="grid h-10 w-10 place-items-center rounded-full border"><CalendarDays className="h-4 w-4" /></button>
          <button className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-900">Get in touch</button>
        </div>
      </div>
    </section>
  )
}
