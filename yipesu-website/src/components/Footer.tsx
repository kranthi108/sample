'use client'

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '@/i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* University Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">Y</span>
              </div>
              <h3 className="font-heading font-bold text-lg">YIPESU</h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Young India Physical Education & Sports University — India&apos;s first dedicated
              sector-specific public sports university.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-accent-400 mb-4">{t.footer.quick_links}</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-gray-300 hover:text-white transition-colors">{t.nav.about}</Link></li>
              <li><Link href="/academics" className="text-gray-300 hover:text-white transition-colors">{t.nav.academics}</Link></li>
              <li><Link href="/admissions" className="text-gray-300 hover:text-white transition-colors">{t.nav.admissions}</Link></li>
              <li><Link href="/research" className="text-gray-300 hover:text-white transition-colors">{t.nav.research}</Link></li>
              <li><Link href="/campus" className="text-gray-300 hover:text-white transition-colors">{t.nav.campus}</Link></li>
              <li><Link href="/governance" className="text-gray-300 hover:text-white transition-colors">{t.nav.governance}</Link></li>
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h4 className="font-bold text-accent-400 mb-4">{t.footer.important_links}</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="https://www.ugc.gov.in" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">{t.footer.ugc}</a></li>
              <li><a href="https://www.education.gov.in/nep" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">{t.footer.nep}</a></li>
              <li><a href="https://www.telangana.gov.in" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">{t.footer.telangana_gov}</a></li>
              <li><a href="https://sportsauthorityofindia.nic.in" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">{t.footer.sports_authority}</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-accent-400 mb-4">{t.footer.connect}</h4>
            <div className="space-y-3 text-sm text-gray-300">
              <p>YIPESU Campus, Hyderabad,<br />Telangana, India</p>
              <p>+91 40-XXXX-XXXX</p>
              <p>info@yipesu.ac.in</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-700">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-400">
            <p>{t.footer.copyright}</p>
            <p>{t.footer.disclaimer}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
