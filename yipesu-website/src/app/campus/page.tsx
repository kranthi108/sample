'use client'

import React from 'react'
import { useLanguage } from '@/i18n/LanguageContext'

const facilities = [
  { name: 'Olympic Swimming Complex', desc: '50m & 25m pools', capacity: '2000 spectators' },
  { name: 'Athletics Stadium', desc: '400m synthetic track', capacity: '10,000 spectators' },
  { name: 'Indoor Sports Arena', desc: 'Basketball, volleyball, badminton', capacity: '5000 spectators' },
  { name: 'Cricket Ground', desc: 'Full-sized with practice nets', capacity: '5000 spectators' },
  { name: 'Tennis Complex', desc: '8 courts (hard & clay)', capacity: '1000 spectators' },
  { name: 'Gymnasium & Fitness Centre', desc: 'Strength & cardio training', capacity: '200 athletes' },
]

export default function CampusPage() {
  const { t } = useLanguage()

  return (
    <div>
      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">{t.campus.title}</h1>
          <p className="text-xl text-blue-200 max-w-3xl">{t.campus.subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-br from-primary-100 to-blue-100 rounded-2xl h-64 flex items-center justify-center mb-8">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto text-primary-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              </svg>
              <p className="text-primary-600 font-medium text-lg">Campus Aerial View</p>
              <p className="text-primary-400">[Panoramic Campus Photo Placeholder]</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-primary-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-primary-600">200+</p>
              <p className="text-sm text-gray-600">Acres Campus</p>
            </div>
            <div className="bg-accent-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-accent-600">50+</p>
              <p className="text-sm text-gray-600">Sports Disciplines</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-green-600">12</p>
              <p className="text-sm text-gray-600">Venues & Arenas</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-4">
              <p className="text-3xl font-bold text-orange-600">24/7</p>
              <p className="text-sm text-gray-600">Training Access</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.campus.facilities}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((f) => (
              <div key={f.name} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 card-hover">
                <div className="h-32 bg-gradient-to-br from-primary-50 to-blue-50 flex items-center justify-center">
                  <p className="text-xs text-primary-400">[Facility Photo]</p>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 mb-1">{f.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{f.desc}</p>
                  <span className="text-xs bg-primary-50 text-primary-600 px-2 py-1 rounded-full">{f.capacity}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.campus.medical}</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-gray-700 leading-relaxed mb-6">The YIPESU Sports Medicine Centre provides comprehensive medical support with advanced diagnostic and therapeutic equipment.</p>
              {['Physiotherapy & Rehabilitation', 'Sports Injury Clinic', 'Nutrition Counselling', 'Hydrotherapy Pool', 'Cryotherapy Chamber', 'Mental Health Support'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 mb-2">
                  <svg className="w-5 h-5 text-sports-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-gray-700">{item}</span>
                </div>
              ))}
            </div>
            <div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl h-72 flex items-center justify-center">
              <p className="text-green-500 text-sm">[Sports Medicine Centre Photo]</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
