import React, { useState } from 'react'
import { Mail, Phone, Clock, Send, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setSent(true)
    setLoading(false)
  }

  return (
    <main className="flex-1 bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">Contact Us</h1>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            Have a question or need help? Our support team is here for you. Fill out the form below and we'll respond within 1–2 business days.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Info column */}
          <div className="space-y-5">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-full bg-teal-50 flex items-center justify-center">
                  <Mail size={16} className="text-teal-600" />
                </div>
                <h3 className="font-semibold text-gray-800 text-sm">Email Support</h3>
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">upstartloans1989@gmail.com</p>
              <p className="text-gray-400 text-xs mt-1">Response within 1–2 business days</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center">
                  <Clock size={16} className="text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-800 text-sm">Business Hours</h3>
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">Mon – Fri: 9:00 AM – 6:00 PM EST</p>
              <p className="text-gray-400 text-xs mt-1">Closed weekends & federal holidays</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center">
                  <Phone size={16} className="text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-800 text-sm">Loan Questions?</h3>
              </div>
              <p className="text-gray-500 text-xs leading-relaxed">For loan status or lender questions, please contact your lender directly using the info in your approval email.</p>
            </div>
          </div>

          {/* Contact form */}
          <div className="md:col-span-2">
            {sent ? (
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={28} className="text-green-600" />
                </div>
                <h2 className="font-semibold text-gray-800 text-lg mb-2">Message Sent!</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Thank you for reaching out. We've received your message and will get back to you within 1–2 business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Full Name *</label>
                    <input
                      required
                      value={form.name}
                      onChange={e => update('name', e.target.value)}
                      placeholder="John Smith"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Email Address *</label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={e => update('email', e.target.value)}
                      placeholder="john@email.com"
                      className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Subject *</label>
                  <select
                    required
                    value={form.subject}
                    onChange={e => update('subject', e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white"
                  >
                    <option value="">Select a subject</option>
                    <option>Question about my application</option>
                    <option>Loan rates & terms</option>
                    <option>Technical issue</option>
                    <option>Privacy & data request</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={e => update('message', e.target.value)}
                    placeholder="Describe your question or concern..."
                    className="w-full px-3 py-2.5 border border-gray-300 rounded text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-semibold text-sm py-3.5 rounded transition-colors"
                >
                  {loading ? 'Sending…' : <><Send size={15} /> Send Message</>}
                </button>
                <p className="text-gray-400 text-xs text-center">We respect your privacy. Your information is never sold or shared.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
