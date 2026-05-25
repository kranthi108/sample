'use client'

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '@/i18n/LanguageContext'

const departments = [
  { name: 'Sports Science', programmes: 4, faculty: 25 },
  { name: 'Physical Education', programmes: 3, faculty: 20 },
  { name: 'Sports Medicine', programmes: 3, faculty: 15 },
  { name: 'Sports Management', programmes: 2, faculty: 12 },
  { name: 'Sports Psychology', programmes: 2, faculty: 10 },
  { name: 'Coaching Science', programmes: 3, faculty: 18 },
  { name: 'Sports Technology', programmes: 2, faculty: 12 },
  { name: 'Yoga & Wellness', programmes: 2, faculty: 8 },
]

const ugProgrammes = [
  { name: 'B.Sc. Sports Science & Analytics', duration: '4 Years', seats: 60 },
  { name: 'B.P.Ed (Bachelor of Physical Education)', duration: '4 Years', seats: 100 },
  { name: 'B.Sc. Sports Coaching', duration: '3 Years', seats: 40 },
  { name: 'B.A. Sports Management', duration: '3 Years', seats: 40 },
]

const pgProgrammes = [
  { name: 'M.Sc. Sports Science', duration: '2 Years', seats: 30 },
  { name: 'M.P.Ed (Master of Physical Education)', duration: '2 Years', seats: 50 },
  { name: 'M.Sc. Sports Medicine & Rehabilitation', duration: '2 Years', seats: 20 },
  { name: 'MBA Sports Management', duration: '2 Years', seats: 30 },
  { name: 'M.A. Sports Psychology', duration: '2 Years', seats: 20 },
]

export default function AcademicsPage() {
  const { t } = useLanguage()

  return (
    <div>
      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">{t.academics.title}</h1>
          <p className="text-xl text-blue-200 max-w-3xl">{t.academics.subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.academics.departments}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {departments.map((dept) => (
              <div key={dept.name} className="bg-gray-50 rounded-xl p-5 border border-gray-100 card-hover">
                <h3 className="font-semibold text-gray-900 text-sm mb-3">Dept. of {dept.name}</h3>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span>{dept.programmes} Programmes</span>
                  <span>{dept.faculty} Faculty</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.academics.undergraduate}</h2>
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
            <table className="w-full">
              <thead className="bg-primary-50">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-primary-700">Programme</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-primary-700">Duration</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-primary-700">Seats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ugProgrammes.map((prog) => (
                  <tr key={prog.name} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{prog.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{prog.duration}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{prog.seats}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="section-heading mb-8">{t.academics.postgraduate}</h2>
          <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
            <table className="w-full">
              <thead className="bg-accent-50">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-accent-700">Programme</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-accent-700">Duration</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-accent-700">Seats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pgProgrammes.map((prog) => (
                  <tr key={prog.name} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{prog.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{prog.duration}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{prog.seats}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-12 bg-primary-500 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-2xl font-heading font-bold mb-4">Interested in our programmes?</h3>
          <Link href="/admissions" className="btn-accent">View Admissions</Link>
        </div>
      </section>
    </div>
  )
}
