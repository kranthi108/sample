'use client'

import React from 'react'
import { useLanguage } from '@/i18n/LanguageContext'

export default function ContactPage() {
  const { t } = useLanguage()

  return (
    <div>
      <section className="bg-gradient-to-r from-primary-800 to-primary-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">{t.contact.title}</h1>
          <p className="text-xl text-blue-200 max-w-3xl">{t.contact.subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-heading font-bold text-primary-700 mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900">{t.contact.address}</h3>
                  <p className="text-gray-600 text-sm mt-1">Young India Physical Education and Sports University<br />University Campus, Gachibowli<br />Hyderabad, Telangana 500032, India</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{t.contact.phone}</h3>
                  <p className="text-gray-600 text-sm mt-1">+91 40-XXXX-XXXX (General)<br />Toll Free: 1800-XXX-XXXX</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{t.contact.email}</h3>
                  <p className="text-gray-600 text-sm mt-1">info@yipesu.ac.in<br />admissions@yipesu.ac.in</p>
                </div>
              </div>
              <div className="mt-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl h-48 flex items-center justify-center">
                <p className="text-sm text-gray-500">[Google Map Placeholder]</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
              <h2 className="text-2xl font-heading font-bold text-primary-700 mb-6">Send us a Message</h2>
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.contact.form_name}</label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none" placeholder="Enter your full name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.contact.form_email}</label>
                  <input type="email" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none" placeholder="Enter your email" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.contact.form_subject}</label>
                  <select className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none bg-white">
                    <option value="">Select a subject</option>
                    <option value="admissions">Admissions</option>
                    <option value="academics">Academics</option>
                    <option value="general">General</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t.contact.form_message}</label>
                  <textarea rows={5} className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none" placeholder="Your message..." />
                </div>
                <button type="submit" className="w-full btn-primary justify-center">{t.contact.form_submit}</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-primary-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-heading font-bold mb-4">Office Hours</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div><p className="font-semibold">Monday - Friday</p><p className="text-blue-200 text-sm">9:00 AM - 5:30 PM</p></div>
            <div><p className="font-semibold">Saturday</p><p className="text-blue-200 text-sm">9:00 AM - 1:00 PM</p></div>
            <div><p className="font-semibold">Sunday & Holidays</p><p className="text-blue-200 text-sm">Closed</p></div>
          </div>
        </div>
      </section>
    </div>
  )
}
