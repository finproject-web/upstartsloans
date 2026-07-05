import React from 'react'
import { CheckCircle, ClipboardList, Zap, DollarSign, Shield, Clock, ArrowRight } from 'lucide-react'

const steps = [
  {
    icon: <ClipboardList size={28} className="text-teal-600" />,
    title: 'Step 1 — Fill Out the Form',
    desc: 'Complete our simple, secure online form in as little as 5 minutes. We only ask for the information necessary to match you with the right lenders. No paperwork, no faxing, no branch visits required.',
    points: ['Basic personal information', 'Employment & income details', 'Loan amount & purpose'],
  },
  {
    icon: <Zap size={28} className="text-blue-600" />,
    title: 'Step 2 — Get Matched Instantly',
    desc: 'Once you submit, our system instantly searches our network of trusted lenders to find offers that match your profile. This process does not affect your credit score.',
    points: ['No hard credit inquiry at this stage', 'Multiple lender offers compared', 'Results in seconds'],
  },
  {
    icon: <DollarSign size={28} className="text-green-600" />,
    title: 'Step 3 — Review Your Offer',
    desc: 'You\'ll be presented with loan offers tailored to you. Review the terms, interest rates, and repayment schedule carefully before accepting anything.',
    points: ['Compare rates side by side', 'No obligation to accept', 'Ask questions before signing'],
  },
  {
    icon: <CheckCircle size={28} className="text-teal-600" />,
    title: 'Step 4 — Receive Your Funds',
    desc: 'Once you accept a lender\'s offer and complete their verification process, funds are typically deposited directly into your bank account as soon as the next business day.',
    points: ['Direct deposit to your account', 'As fast as 1 business day', 'Flexible repayment options'],
  },
]

export default function HowItWorks({ onStart }) {
  return (
    <main className="flex-1 bg-gray-50">
      {/* Hero banner */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">How It Works</h1>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            Getting a personal loan through Upstart Loans is fast, simple, and secure. Here's exactly what to expect.
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        {steps.map((s, i) => (
          <div key={i} className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 sm:p-8 flex gap-5">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gray-50 border border-gray-200 flex items-center justify-center">
              {s.icon}
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">{s.title}</h2>
              <p className="text-gray-500 text-sm leading-relaxed mb-3">{s.desc}</p>
              <ul className="space-y-1">
                {s.points.map((p, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm text-gray-600">
                    <CheckCircle size={13} className="text-green-500 flex-shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Trust section */}
      <div className="bg-white border-t border-gray-200 py-10 px-4">
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          {[
            { icon: <Shield size={22} className="text-teal-600 mx-auto mb-2" />, title: '256-bit SSL', desc: 'Your data is fully encrypted and protected at every step.' },
            { icon: <Clock size={22} className="text-blue-600 mx-auto mb-2" />, title: 'Fast Decisions', desc: 'Get matched with lenders in seconds, not days.' },
            { icon: <CheckCircle size={22} className="text-green-600 mx-auto mb-2" />, title: 'No Obligation', desc: 'Checking your options never commits you to any offer.' },
          ].map((item, i) => (
            <div key={i} className="p-4">
              {item.icon}
              <h3 className="font-semibold text-gray-800 text-sm mb-1">{item.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="py-12 px-4 text-center">
        <p className="text-gray-600 text-sm mb-4">Ready to get started? It takes less than 5 minutes.</p>
        <button onClick={() => onStart()}
          className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-8 py-3.5 rounded transition-colors w-full sm:w-auto justify-center">
          Apply Now — It's Free <ArrowRight size={16} />
        </button>
      </div>
    </main>
  )
}
