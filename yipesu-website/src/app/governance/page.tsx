'use client'

import React from 'react'
import { useLanguage } from '@/i18n/LanguageContext'

const leadership = [
  { role: 'Chancellor', name: 'Hon. Governor of Telangana' },
  { role: 'Vice-Chancellor', name: 'Prof. [To be appointed]' },
  { role: 'Registrar', name: '[To be appointed]' },
  { role: 'Dean, Academic Affairs', name: '[To be appointed]' },
  { role: 'Dean, Sports', name: '[To be appointed]' },
  { role: 'Controller of Examinations', name: '[To be appointed]' },
]

const committees = [
  { name: 'Academic Council', members: 15 },
  { name: 'Executive Council', members: 12 },
  { name: 'Finance Committee', members: 8 },
  { name: 'Board of Studies', members: 10 },
  { name: 'Sports Board', members: 10 },
  { name: 'Internal Quality Assurance Cell', members: 8 },
  { name: 'Anti-Ragging Committee', members: 7 },
  { name: 'Grievance Redressal Cell', members: 6 },
]

export default function GovernancePage() {
  const { t } = useLanguage()

  return (
    <div>
      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">{t.governance.title}</h1>
          <p className="text-xl text-blue-200 max-w-3xl">{t.governance.subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">University Leadership</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadership.map((leader) => (
              <div key={leader.role} className="bg-gray-50 rounded-xl p-6 border border-gray-100 card-hover text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-200 to-primary-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <p className="text-xs font-semibold text-accent-600 mb-1">{leader.role}</p>
                <h3 className="font-bold text-gray-900">{leader.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.governance.committees}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {committees.map((c) => (
              <div key={c.name} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900">{c.name}</h3>
                  <span className="bg-primary-50 text-primary-600 text-xs font-semibold px-2 py-1 rounded-full">{c.members} Members</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.governance.rti}</h2>
          <div className="bg-primary-50 rounded-2xl p-8 border border-primary-100">
            <h3 className="font-bold text-gray-900 mb-4">Right to Information (RTI)</h3>
            <p className="text-sm text-gray-600 mb-4">YIPESU is committed to transparency. In compliance with the RTI Act, 2005, all citizens have the right to request information.</p>
            <div className="bg-white rounded-xl divide-y divide-gray-100">
              {[
                { item: 'RTI Nodal Officer', value: 'To be designated' },
                { item: 'Application Fee', value: '₹10 (as per RTI Act)' },
                { item: 'Response Timeline', value: '30 days from receipt' },
              ].map((info) => (
                <div key={info.item} className="flex items-center justify-between px-6 py-4">
                  <span className="text-sm text-gray-700">{info.item}</span>
                  <span className="text-sm font-semibold text-gray-900">{info.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
