'use client'

import React from 'react'
import { useLanguage } from '@/i18n/LanguageContext'

const newsItems = [
  { date: '20 May 2025', title: 'YIPESU Announces First Academic Session 2025-26', category: 'Announcement', desc: 'The University officially announces the commencement of its first academic session.' },
  { date: '15 May 2025', title: 'Sports Medicine Centre Inaugurated', category: 'Infrastructure', desc: 'New Sports Medicine Centre with hydrotherapy and cryotherapy facilities inaugurated.' },
  { date: '10 May 2025', title: 'MoU Signed with IOC', category: 'Partnership', desc: 'YIPESU signs a historic MoU with the International Olympic Committee.' },
  { date: '05 May 2025', title: 'Admissions Open for 2025-26', category: 'Admissions', desc: 'Applications now accepted for UG, PG, and doctoral programmes.' },
  { date: '01 May 2025', title: 'Cricket Academy Partners with BCCI', category: 'Sports', desc: 'YIPESU Cricket Academy selected as BCCI centre of excellence.' },
  { date: '25 Apr 2025', title: 'AI Research Grant Awarded', category: 'Research', desc: '₹5 Crore grant for AI-powered sports analytics tools.' },
]

const events = [
  { date: 'Jun 1-5, 2025', title: 'Orientation Programme', location: 'Main Auditorium' },
  { date: 'Jun 15, 2025', title: 'Inter-University Sports Meet', location: 'Athletics Stadium' },
  { date: 'Jul 1-3, 2025', title: 'National Conference on Sports Science', location: 'Conference Hall' },
  { date: 'Aug 5, 2025', title: 'Entrance Examination 2025', location: 'Examination Hall' },
]

export default function NewsPage() {
  const { t } = useLanguage()

  return (
    <div>
      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">{t.news.title}</h1>
          <p className="text-xl text-blue-200 max-w-3xl">{t.news.subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.news.latest}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsItems.map((item, idx) => (
              <article key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 card-hover">
                <div className="h-40 bg-gradient-to-br from-primary-50 to-accent-50 flex items-center justify-center">
                  <p className="text-xs text-primary-400">[News Image]</p>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full font-medium">{item.category}</span>
                    <span className="text-xs text-gray-400">{item.date}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.news.events}</h2>
          <div className="space-y-4">
            {events.map((event, idx) => (
              <div key={idx} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col md:flex-row items-start md:items-center gap-4 card-hover">
                <div className="bg-primary-500 text-white px-4 py-2 rounded-lg text-center min-w-[140px]">
                  <p className="text-sm font-bold">{event.date}</p>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{event.title}</h3>
                  <p className="text-sm text-gray-500">{event.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
