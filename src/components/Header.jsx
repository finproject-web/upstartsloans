import React, { useState } from 'react'
import { Shield, Menu, X } from 'lucide-react'
import logo from '../../logo.png'

const navLinks = [
  { label: 'How It Works', page: 'how-it-works' },
  { label: 'Rates & Fees', page: 'rates-fees' },
  { label: 'FAQs', page: 'faqs' },
  { label: 'Advertising Disclosure', page: 'advertising-disclosure' },
  { label: 'Contact', page: 'contact' },
]

export default function Header({ currentPage, onNavigate, onStart }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const go = (page) => {
    onNavigate(page)
    setMenuOpen(false)
  }

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <button onClick={() => go('home')} className="flex items-center gap-2.5">
          <img src={logo} alt="Upstart Loans Logo" className="h-8 sm:h-10 w-auto" />
          <div className="leading-tight text-left">
            <div className="text-base sm:text-lg font-extrabold tracking-tight" style={{ color: '#00b8a9' }}>
              Upstart Loans
            </div>
            <div className="hidden sm:block text-xs font-medium text-gray-400 tracking-wide">Smart Financial Solutions</div>
          </div>
        </button>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => (
            <button
              key={link.page}
              onClick={() => go(link.page)}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors
                ${currentPage === link.page
                  ? 'text-teal-700 bg-teal-50'
                  : 'text-gray-600 hover:text-teal-600 hover:bg-gray-50'}`}
            >
              {link.label}
            </button>
          ))}
          <button onClick={() => onStart()}
            className="ml-3 px-4 py-2 text-xs font-semibold text-white rounded transition-colors"
            style={{ backgroundColor: '#00b8a9' }}>
            Apply Now
          </button>
        </nav>

        {/* Mobile: SSL + hamburger */}
        <div className="flex items-center gap-3 lg:hidden">
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <Shield size={12} className="text-green-500" />
            <span className="hidden sm:inline font-medium">256-bit SSL</span>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-1 text-gray-600">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Desktop SSL badge */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs text-gray-500">
          <Shield size={13} className="text-green-500" />
          <span className="font-medium">256-bit SSL</span>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white px-4 pb-4 pt-2 space-y-1">
          {navLinks.map(link => (
            <button
              key={link.page}
              onClick={() => go(link.page)}
              className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded transition-colors
                ${currentPage === link.page
                  ? 'text-teal-700 bg-teal-50'
                  : 'text-gray-700 hover:bg-gray-50'}`}
            >
              {link.label}
            </button>
          ))}
          <button onClick={() => { onStart(); setMenuOpen(false) }}
            className="w-full mt-2 py-3 text-sm font-semibold text-white rounded"
            style={{ backgroundColor: '#00b8a9' }}>
            Apply Now — It's Free
          </button>
        </div>
      )}
    </header>
  )
}
