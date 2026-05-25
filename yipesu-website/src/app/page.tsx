'use client'

import React from 'react'
import Link from 'next/link'
import { useLanguage } from '@/i18n/LanguageContext'

const stats = [
  { value: '50+', label: 'Sports Disciplines' },
  { value: '200+', label: 'Faculty Members' },
  { value: '5000+', label: 'Students' },
  { value: '100+', label: 'Research Papers' },
]

const programmes = [
  { title: 'Sports Science & Analytics', level: 'B.Sc. / M.Sc.', icon: '🔬', description: 'Apply data science and analytics to optimize athletic performance.' },
  { title: 'Physical Education', level: 'B.P.Ed / M.P.Ed', icon: '🏃', description: 'Comprehensive training in physical education teaching.' },
  { title: 'Sports Medicine & Rehab', level: 'M.Sc. / PG Diploma', icon: '🏥', description: 'Prevention, treatment, and rehabilitation of sports injuries.' },
  { title: 'Sports Management', level: 'MBA Sports Mgmt', icon: '📊', description: 'Business leadership for sports organizations.' },
  { title: 'Coaching & Performance', level: 'B.Sc. / Diploma', icon: '🏆', description: 'Scientific coaching methods and athlete development.' },
  { title: 'Sports Psychology', level: 'M.A. / Ph.D.', icon: '🧠', description: 'Mental performance and psychological wellbeing of athletes.' },
]

const facilities = [
  { name: 'Olympic Swimming Complex', icon: '🏊' },
  { name: 'Athletics Stadium', icon: '🏟️' },
  { name: 'Indoor Sports Arena', icon: '🏀' },
  { name: 'Gymnasium & Fitness', icon: '💪' },
  { name: 'Cricket Academy', icon: '🏏' },
  { name: 'Tennis Courts', icon: '🎾' },
  { name: 'Shooting Range', icon: '🎯' },
  { name: 'Yoga & Wellness Centre', icon: '🧘' },
]

const newsItems = [
  { date: '20 May 2025', title: 'YIPESU Announces First Academic Session 2025-26', category: 'Announcement' },
  { date: '15 May 2025', title: 'State-of-the-art Sports Medicine Centre Inaugurated', category: 'Event' },
  { date: '10 May 2025', title: 'MoU Signed with International Olympic Committee', category: 'Partnership' },
  { date: '05 May 2025', title: 'Admission Applications Open for 2025-26 Session', category: 'Admissions' },
]

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-700 to-primary-500 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-accent-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-sports-green rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
                <span className="w-2 h-2 bg-sports-green rounded-full animate-pulse" />
                <span className="text-sm font-medium">Established 2025 | Government of Telangana</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6">
                {t.hero.title}
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-4">{t.hero.subtitle}</p>
              <p className="text-blue-200 mb-8">{t.hero.tagline}</p>
              <div className="flex flex-wrap gap-4">
                <Link href="/admissions" className="btn-accent">
                  {t.hero.cta_admissions}
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link href="/academics" className="inline-flex items-center px-6 py-3 border-2 border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 transition-all">
                  {t.hero.cta_programmes}
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="bg-gradient-to-br from-accent-400/20 to-sports-green/20 rounded-xl h-72 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-5xl">🏅</span>
                    </div>
                    <p className="text-xl font-bold">Building Champions</p>
                    <p className="text-blue-200 text-sm mt-2">World-Class Sports Education</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative border-t border-white/20 bg-white/5 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold text-accent-400">{stat.value}</p>
                  <p className="text-sm text-blue-200 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-heading">{t.about.title}</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">{t.about.history_text}</p>
              <p className="text-gray-600 mb-8 leading-relaxed">{t.about.vision_text}</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/about" className="btn-primary">Learn More</Link>
                <Link href="/governance" className="btn-secondary">Governance</Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary-50 rounded-xl p-6 card-hover">
                <span className="text-2xl">🎓</span>
                <h4 className="font-bold text-primary-700 mt-3 mb-1">Academic Excellence</h4>
                <p className="text-sm text-gray-600">World-class faculty & curriculum</p>
              </div>
              <div className="bg-accent-50 rounded-xl p-6 card-hover mt-8">
                <span className="text-2xl">🏅</span>
                <h4 className="font-bold text-accent-700 mt-3 mb-1">Sports Excellence</h4>
                <p className="text-sm text-gray-600">Olympic-standard facilities</p>
              </div>
              <div className="bg-green-50 rounded-xl p-6 card-hover">
                <span className="text-2xl">🔬</span>
                <h4 className="font-bold text-green-700 mt-3 mb-1">Research Focus</h4>
                <p className="text-sm text-gray-600">Cutting-edge sports science</p>
              </div>
              <div className="bg-orange-50 rounded-xl p-6 card-hover mt-8">
                <span className="text-2xl">🌏</span>
                <h4 className="font-bold text-orange-700 mt-3 mb-1">Global Outlook</h4>
                <p className="text-sm text-gray-600">International partnerships</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-heading">{t.academics.title}</h2>
            <p className="section-subheading mx-auto">{t.academics.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programmes.map((prog) => (
              <div key={prog.title} className="bg-white rounded-xl p-6 shadow-sm card-hover border border-gray-100">
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{prog.icon}</span>
                  <div>
                    <span className="text-xs font-semibold text-accent-600 bg-accent-50 px-2 py-1 rounded-full">{prog.level}</span>
                    <h3 className="font-bold text-gray-900 mt-2 mb-2">{prog.title}</h3>
                    <p className="text-sm text-gray-600">{prog.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/academics" className="btn-primary">View All Programmes</Link>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-16 md:py-24 bg-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">World-Class Sports Facilities</h2>
            <p className="text-blue-200 text-lg max-w-3xl mx-auto">State-of-the-art infrastructure across 50+ sporting disciplines</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {facilities.map((facility) => (
              <div key={facility.name} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105">
                <span className="text-4xl block mb-3">{facility.icon}</span>
                <p className="font-medium text-sm">{facility.name}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/campus" className="inline-flex items-center px-6 py-3 border-2 border-accent-400 text-accent-400 font-semibold rounded-lg hover:bg-accent-400 hover:text-white transition-all">
              Explore Campus
            </Link>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <h2 className="section-heading">{t.news.title}</h2>
              <p className="section-subheading">{t.news.subtitle}</p>
            </div>
            <Link href="/news" className="mt-4 md:mt-0 btn-secondary">View All</Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newsItems.map((item, idx) => (
              <article key={idx} className="bg-white rounded-xl overflow-hidden shadow-sm card-hover border border-gray-100">
                <div className="h-32 bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs bg-primary-50 text-primary-600 px-2 py-0.5 rounded-full font-medium">{item.category}</span>
                    <span className="text-xs text-gray-400">{item.date}</span>
                  </div>
                  <h3 className="font-semibold text-sm text-gray-900 line-clamp-2">{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-accent-500 to-accent-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Ready to Shape Your Future in Sports?</h2>
          <p className="text-xl text-amber-100 mb-8">Join India&apos;s premier sports university.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/admissions" className="inline-flex items-center px-8 py-4 bg-white text-accent-600 font-bold rounded-lg hover:bg-gray-100 transition-all shadow-lg">
              Apply Now
            </Link>
            <Link href="/contact" className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-all">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
