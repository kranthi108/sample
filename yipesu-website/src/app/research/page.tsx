'use client'

import React from 'react'
import { useLanguage } from '@/i18n/LanguageContext'

const areas = [
  { name: 'Sports Biomechanics', icon: '⚙️', desc: 'Motion analysis and performance optimization' },
  { name: 'Sports Medicine', icon: '🏥', desc: 'Injury prevention and rehabilitation' },
  { name: 'Exercise Physiology', icon: '❤️', desc: 'Cardiovascular and metabolic responses' },
  { name: 'Sports Nutrition', icon: '🥗', desc: 'Dietary strategies for performance' },
  { name: 'Sports Psychology', icon: '🧠', desc: 'Mental performance and resilience' },
  { name: 'Sports Technology', icon: '💻', desc: 'AI analytics and wearable tech' },
  { name: 'Coaching Science', icon: '📋', desc: 'Evidence-based coaching methods' },
  { name: 'Sports Governance', icon: '🏛️', desc: 'Policy and management frameworks' },
]

export default function ResearchPage() {
  const { t } = useLanguage()

  return (
    <div>
      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">{t.research.title}</h1>
          <p className="text-xl text-blue-200 max-w-3xl">{t.research.subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.research.areas}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {areas.map((area) => (
              <div key={area.name} className="bg-gray-50 rounded-xl p-6 border border-gray-100 card-hover">
                <span className="text-3xl block mb-3">{area.icon}</span>
                <h3 className="font-bold text-gray-900 mb-2">{area.name}</h3>
                <p className="text-sm text-gray-600">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.research.publications}</h2>
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <div className="grid md:grid-cols-3 gap-8 text-center mb-8">
              <div>
                <p className="text-4xl font-bold text-primary-500">100+</p>
                <p className="text-sm text-gray-600 mt-1">Research Papers</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-accent-500">25+</p>
                <p className="text-sm text-gray-600 mt-1">Ongoing Projects</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-sports-green">15+</p>
                <p className="text-sm text-gray-600 mt-1">Patents Filed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.research.collaborations}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { partner: 'Indian Olympic Association', flag: '🇮🇳' },
              { partner: 'Sports Authority of India', flag: '🇮🇳' },
              { partner: 'International Olympic Committee', flag: '🌍' },
              { partner: 'Loughborough University, UK', flag: '🇬🇧' },
              { partner: 'Australian Institute of Sport', flag: '🇦🇺' },
              { partner: 'National Institute of Sports', flag: '🇮🇳' },
            ].map((c) => (
              <div key={c.partner} className="bg-primary-50 rounded-xl p-6 border border-primary-100 card-hover">
                <span className="text-2xl">{c.flag}</span>
                <h3 className="font-bold text-gray-900 mt-2">{c.partner}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
