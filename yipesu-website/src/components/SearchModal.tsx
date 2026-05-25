'use client'

import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/i18n/LanguageContext'

type SearchResult = {
  title: string
  description: string
  href: string
  category: string
}

const searchableContent: SearchResult[] = [
  { title: 'About YIPESU', description: 'Learn about India\'s first dedicated sports university', href: '/about', category: 'About' },
  { title: 'Vision & Mission', description: 'Our vision to become a globally distinguished university', href: '/about', category: 'About' },
  { title: 'Academic Programmes', description: 'Undergraduate, Postgraduate, Doctoral and Diploma programmes', href: '/academics', category: 'Academics' },
  { title: 'B.Sc. Sports Science', description: '4-year undergraduate programme in sports science', href: '/academics', category: 'Academics' },
  { title: 'Admission Process', description: 'How to apply for admission at YIPESU', href: '/admissions', category: 'Admissions' },
  { title: 'Fee Structure', description: 'Detailed fee information for all programmes', href: '/admissions', category: 'Admissions' },
  { title: 'Scholarships', description: 'Financial aid and scholarship opportunities', href: '/admissions', category: 'Admissions' },
  { title: 'Research Areas', description: 'Sports biomechanics, medicine, nutrition, psychology', href: '/research', category: 'Research' },
  { title: 'Sports Facilities', description: 'Olympic-standard sports infrastructure', href: '/campus', category: 'Campus' },
  { title: 'Governance Structure', description: 'University governance aligned with UGC norms', href: '/governance', category: 'Governance' },
  { title: 'RTI Information', description: 'Right to Information disclosures', href: '/governance', category: 'Governance' },
  { title: 'News & Announcements', description: 'Latest updates from YIPESU', href: '/news', category: 'News' },
  { title: 'Contact Information', description: 'Reach out to YIPESU', href: '/contact', category: 'Contact' },
]

export default function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { t } = useLanguage()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen && inputRef.current) inputRef.current.focus()
  }, [isOpen])

  useEffect(() => {
    if (query.trim().length < 2) { setResults([]); return }
    const filtered = searchableContent.filter(
      (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
    )
    setResults(filtered)
  }, [query])

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    if (isOpen) {
      document.addEventListener('keydown', handleEsc)
      document.body.style.overflow = 'hidden'
    }
    return () => { document.removeEventListener('keydown', handleEsc); document.body.style.overflow = '' }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 px-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden">
        <div className="flex items-center border-b px-4 py-3">
          <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder={t.search.placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 text-lg outline-none placeholder-gray-400"
          />
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 ml-3">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto">
          {query.trim().length >= 2 && results.length === 0 && (
            <div className="p-8 text-center text-gray-500">{t.search.no_results}</div>
          )}
          {results.length > 0 && (
            <div className="p-2">
              <p className="px-3 py-2 text-xs text-gray-500 font-medium">{t.search.results_for} &ldquo;{query}&rdquo;</p>
              {results.map((result, idx) => (
                <Link key={idx} href={result.href} onClick={() => { onClose(); setQuery('') }}
                  className="block px-3 py-3 rounded-lg hover:bg-primary-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">{result.title}</p>
                      <p className="text-sm text-gray-500 mt-0.5">{result.description}</p>
                    </div>
                    <span className="text-xs bg-primary-100 text-primary-600 px-2 py-1 rounded-full">{result.category}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
          {query.trim().length < 2 && (
            <div className="p-6 text-center text-gray-400 text-sm">Type at least 2 characters to search</div>
          )}
        </div>
      </div>
    </div>
  )
}
