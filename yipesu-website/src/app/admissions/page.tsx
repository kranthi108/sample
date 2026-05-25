'use client'

import React from 'react'
import { useLanguage } from '@/i18n/LanguageContext'

const steps = [
  { step: 1, title: 'Online Application', desc: 'Fill the online application form with all details' },
  { step: 2, title: 'Document Submission', desc: 'Upload academic and sports certificates' },
  { step: 3, title: 'Entrance Test / Trials', desc: 'Appear for university entrance test and sports trials' },
  { step: 4, title: 'Merit List & Counselling', desc: 'Attend counselling based on combined merit' },
  { step: 5, title: 'Fee Payment & Enrollment', desc: 'Complete fee payment and finalize enrollment' },
]

const dates = [
  { event: 'Application Form Available', date: 'June 1, 2025' },
  { event: 'Last Date for Application', date: 'July 15, 2025' },
  { event: 'Entrance Test', date: 'August 5, 2025' },
  { event: 'Sports Trials', date: 'August 10-12, 2025' },
  { event: 'Merit List Publication', date: 'August 20, 2025' },
  { event: 'Classes Commence', date: 'September 15, 2025' },
]

const fees = [
  { programme: 'B.Sc. Sports Science', annual: '₹75,000', hostel: '₹40,000' },
  { programme: 'B.P.Ed', annual: '₹60,000', hostel: '₹40,000' },
  { programme: 'M.Sc. Sports Science', annual: '₹90,000', hostel: '₹45,000' },
  { programme: 'MBA Sports Management', annual: '₹1,50,000', hostel: '₹50,000' },
  { programme: 'Ph.D. Programmes', annual: '₹1,00,000', hostel: '₹45,000' },
]

export default function AdmissionsPage() {
  const { t } = useLanguage()

  return (
    <div>
      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">{t.admissions.title}</h1>
          <p className="text-xl text-blue-200 max-w-3xl">{t.admissions.subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-12">{t.admissions.process}</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {steps.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-3">{item.step}</div>
                <h3 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.admissions.important_dates}</h2>
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
            {dates.map((item) => (
              <div key={item.event} className="flex items-center justify-between px-6 py-4 border-b border-gray-100 last:border-0 hover:bg-primary-50">
                <span className="font-medium text-gray-900">{item.event}</span>
                <span className="text-sm bg-accent-50 text-accent-700 px-3 py-1 rounded-full font-semibold">{item.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.admissions.fees}</h2>
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
            <table className="w-full">
              <thead className="bg-primary-50">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-primary-700">Programme</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-primary-700">Annual Fee</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-primary-700">Hostel (Optional)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {fees.map((item) => (
                  <tr key={item.programme} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{item.programme}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.annual}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{item.hostel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-accent-50 to-yellow-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.admissions.scholarships}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'YIPESU Merit Scholarship', coverage: '100% Tuition Waiver' },
              { name: 'SC/ST/OBC Scholarship', coverage: 'Full Fee Waiver + Stipend' },
              { name: 'Sports Excellence Award', coverage: '50% Tuition Waiver' },
            ].map((s) => (
              <div key={s.name} className="bg-white rounded-xl p-6 shadow-sm border border-accent-100 card-hover">
                <h3 className="font-bold text-gray-900 mb-2">{s.name}</h3>
                <p className="text-sm text-accent-600 font-semibold">{s.coverage}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
