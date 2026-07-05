import React from 'react'
import logo from '../../logo.png'

export default function Footer({ onNavigate }) {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 text-gray-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <img src={logo} alt="Upstart Loans Logo" className="h-8 w-auto" />
              <div className="leading-tight">
                <div className="font-extrabold text-sm" style={{ color: '#00b8a9' }}>Upstart Loans</div>
                <div className="text-xs text-gray-400">Smart Financial Solutions</div>
              </div>
            </div>
            <p className="text-gray-500 text-xs max-w-xs leading-relaxed">
              UpStart Loans is a loan connection service, not a lender. We connect consumers with lenders in our network and do not make credit decisions or guarantee approval.
            </p>
          </div>
          {/* Links */}
          <div className="flex gap-10">
            <div>
              <p className="text-gray-700 font-semibold mb-3 text-xs uppercase tracking-wider">Legal</p>
              <ul className="space-y-2">
                {[
                  { label: 'Advertising Disclosure', page: 'advertising-disclosure' },
                  { label: 'Rates & Fees', page: 'rates-fees' },
                ].map(l => (
                  <li key={l.page}>
                    <button onClick={() => onNavigate(l.page)} className="text-gray-500 hover:text-teal-600 transition-colors text-xs text-left">{l.label}</button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-gray-700 font-semibold mb-3 text-xs uppercase tracking-wider">Support</p>
              <ul className="space-y-2">
                {[
                  { label: 'Contact Us', page: 'contact' },
                  { label: 'FAQs', page: 'faqs' },
                  { label: 'How It Works', page: 'how-it-works' },
                ].map(l => (
                  <li key={l.page}>
                    <button onClick={() => onNavigate(l.page)} className="text-gray-500 hover:text-teal-600 transition-colors text-xs text-left">{l.label}</button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-5 text-center">
          <p className="text-gray-400 text-xs">© {new Date().getFullYear()} UpStart Loans. All rights reserved. Not available in all states.</p>
          <p className="text-gray-400 text-xs mt-1">Loan amounts, rates and terms vary by lender. This site does not constitute a loan offer.</p>
        </div>
      </div>
    </footer>
  )
}
