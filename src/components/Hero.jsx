import React from 'react'
import { Shield, Lock, CheckCircle } from 'lucide-react'
import heroBg from '../hero-bg.jpg'

const loanRanges = [
  '$100 - $500',
  '$500 - $1,000',
  '$1,000 - $2,500',
  '$2,500 - $5,000',
  '$5,000 - $10,000',
  '$10,000 - $25,000',
]

export default function Hero({ onStart }) {
  return (
    <main className="flex-1">

      {/* ── MOBILE: stacked layout ── DESKTOP: photo bg with card left ── */}

      {/* === DESKTOP hero (hidden on mobile) === */}
      <div className="hidden md:flex relative overflow-hidden bg-gray-50" style={{ minHeight: '92vh' }}>

        {/* LEFT — content column */}
        <div className="relative z-10 flex flex-col justify-center w-1/2 px-12 py-12">
          <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-4">Get The Cash You Need, Fast</p>
          <h1 className="text-3xl lg:text-4xl font-light text-gray-700 tracking-wide mb-8 leading-snug">
            Could you use a loan<br />up to <span className="font-semibold text-gray-800">$25,000?</span>
          </h1>

          {/* White card */}
          <div className="w-full max-w-xs bg-white rounded shadow-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-800 text-center mb-5 leading-snug">
              How Much Would You<br />Like To Borrow?
            </h2>
            <div className="grid grid-cols-2 gap-2.5 mb-5">
              {loanRanges.map((range) => (
                <button key={range} onClick={() => onStart(range)}
                  className="border border-gray-300 rounded py-2.5 px-2 text-sm text-gray-700 font-medium text-center bg-white transition-all duration-150 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50">
                  {range}
                </button>
              ))}
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <div className="flex items-center gap-2 border-2 border-green-500 rounded px-4 py-1.5">
                <Shield size={20} className="text-green-600" fill="rgba(220,252,231,1)" />
                <div className="text-center">
                  <p className="text-green-700 font-extrabold text-xs uppercase tracking-wider leading-tight">Secure</p>
                  <p className="text-green-600 text-xs font-medium">SSL Encryption</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-gray-400 text-xs">
                <Lock size={10} /><span>We use 256-bit SSL technology to encrypt your data</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — photo column */}
        <div className="w-1/2 relative overflow-hidden">
          <img
            src={heroBg}
            alt="Happy customer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Left edge fade into bg */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(to right, #f9fafb 0%, transparent 20%)' }} />
        </div>
      </div>

      {/* === MOBILE hero (hidden on desktop) === */}
      <div className="md:hidden flex flex-col">
        {/* Photo — full width on mobile */}
        <div className="relative w-full overflow-hidden" style={{ height: '52vw', minHeight: 200 }}>
          <img src={heroBg} alt="Hero" className="w-full h-full object-cover object-top" />
          {/* bottom fade into white */}
          <div className="absolute bottom-0 left-0 right-0 h-16"
            style={{ background: 'linear-gradient(to bottom, transparent, white)' }} />
        </div>

        {/* Text + card below photo */}
        <div className="bg-white px-5 pt-2 pb-10">
          <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-2 text-center">Get The Cash You Need, Fast</p>
          <h1 className="text-xl font-light text-gray-700 text-center mb-5 leading-snug">
            Could you use a loan up to <span className="font-semibold text-gray-800">$25,000?</span>
          </h1>

          {/* Card */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-5 mx-auto max-w-sm">
            <h2 className="text-base font-semibold text-gray-800 text-center mb-4 leading-snug">
              How Much Would You Like To Borrow?
            </h2>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {loanRanges.map((range) => (
                <button key={range} onClick={() => onStart(range)}
                  className="border border-gray-300 rounded py-3 px-2 text-sm text-gray-700 font-medium text-center bg-white active:bg-blue-50 active:border-blue-500 active:text-blue-600 transition-all">
                  {range}
                </button>
              ))}
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <div className="flex items-center gap-2 border-2 border-green-500 rounded px-4 py-1.5">
                <Shield size={18} className="text-green-600" fill="rgba(220,252,231,1)" />
                <div className="text-center">
                  <p className="text-green-700 font-extrabold text-xs uppercase tracking-wider leading-tight">Secure</p>
                  <p className="text-green-600 text-xs font-medium">SSL Encryption</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-gray-400 text-xs">
                <Lock size={10} /><span>We use 256-bit SSL technology to encrypt your data</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── How It Works ── */}
      <div className="bg-white border-t border-gray-200 py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-8">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '1', title: 'Select Your Amount', desc: 'Choose how much you need and fill out our quick secure form in minutes.' },
              { step: '2', title: 'Get Matched Instantly', desc: 'We connect you with lenders in our network who match your profile.' },
              { step: '3', title: 'Receive Your Funds', desc: 'Accept your offer and get funds deposited directly as soon as the next business day.' },
            ].map((item) => (
              <div key={item.step} className="flex flex-col items-center text-center px-4">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-base font-bold mb-3 flex-shrink-0">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-800 mb-1.5 text-sm">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            {['No hidden fees','No obligation','No credit impact','Funds next business day'].map((t) => (
              <div key={t} className="flex items-center gap-1.5">
                <CheckCircle size={13} className="text-green-500 flex-shrink-0" />
                <span>{t}</span>
              </div>
            ))}
          </div>
          <button onClick={() => onStart()}
            className="mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-8 py-3.5 rounded transition-colors">
            Apply Now — It's Free
          </button>
        </div>
      </div>
    </main>
  )
}
