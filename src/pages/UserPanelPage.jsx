import React from 'react'

// sections
import Header from '../components/site/Header.jsx'
import TitleAuthor from '../components/site/TitleAuthor.jsx'
import BigBanner from '../components/site/BigBanner.jsx'
import ShotPreview from '../components/site/ShotPreview.jsx'
import StudioAbout from '../components/site/StudioAbout.jsx'
import MoreByStatic from '../components/site/MoreByStatic.jsx'
import CategoriesRow from '../components/site/CategoriesRow.jsx'
import FooterLinks from '../components/site/FooterLinks.jsx'
import FixedPromoBar from '../components/layout/FixedPromoBar.jsx'

export default function UserPanelPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-white">
      <Header />
      <main className="mx-auto max-w-[1200px] px-4 md:px-6">
        <TitleAuthor />
        <BigBanner />
        <ShotPreview />      {/* ← your big pink preview section with image */}
        <StudioAbout />
        <MoreByStatic />     {/* ← the 4-card grid */}
        <CategoriesRow />    {/* ← the moving/touch-pause categories strip */}
        <FooterLinks />
      </main>
      <FixedPromoBar />
    </div>
  )
}
