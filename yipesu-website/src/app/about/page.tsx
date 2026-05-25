'use client'

import React from 'react'
import { useLanguage } from '@/i18n/LanguageContext'

export default function AboutPage() {
  const { t } = useLanguage()

  return (
    <div>
      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">{t.about.title}</h1>
          <p className="text-xl text-blue-200 max-w-3xl">India&apos;s first dedicated sector-specific public sports university, established under the YIPESU Act, 2025</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-2xl p-8 border border-primary-100">
              <h2 className="text-2xl font-heading font-bold text-primary-700 mb-4">{t.about.vision}</h2>
              <p className="text-gray-700 leading-relaxed">{t.about.vision_text}</p>
            </div>
            <div className="bg-gradient-to-br from-accent-50 to-yellow-50 rounded-2xl p-8 border border-accent-100">
              <h2 className="text-2xl font-heading font-bold text-accent-700 mb-4">{t.about.mission}</h2>
              <p className="text-gray-700 leading-relaxed">{t.about.mission_text}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading text-center mb-12">{t.about.values}</h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {t.about.values_list.map((value, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 text-center shadow-sm card-hover border border-gray-100">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-primary-600">{idx + 1}</span>
                </div>
                <p className="font-semibold text-gray-800 text-sm">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading">{t.about.history}</h2>
          <p className="text-gray-600 leading-relaxed mb-6">{t.about.history_text}</p>
          <div className="space-y-4">
            {[
              { year: '2025', event: 'University Established under YIPESU Act, 2025' },
              { year: '2025', event: 'Full UGC Recognition and Compliance' },
              { year: '2025', event: 'First Academic Session Commenced' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <div className="w-3 h-3 bg-primary-500 rounded-full" />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{item.year} - {item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-primary-100">
            <h2 className="text-2xl font-heading font-bold text-primary-700 mb-4">{t.about.ugc_compliance}</h2>
            <p className="text-gray-700 leading-relaxed mb-4">{t.about.ugc_text}</p>
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              {['Complete institutional information publicly available', 'No login or registration required', 'All mandatory disclosures published', 'Regular updates as per UGC norms', 'Bilingual content (English + Telugu + Hindi)', 'Transparent governance structure'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-sports-green flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
