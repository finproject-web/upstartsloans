import React, { useState } from 'react'
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react'

const faqs = [
  {
    q: 'What is Upstart Loans?',
    a: 'Upstart Loans is a loan connection service. We are not a lender — we connect consumers with a network of trusted lenders who may be able to offer personal loans ranging from $100 to $25,000.',
  },
  {
    q: 'Does applying affect my credit score?',
    a: 'Submitting a request through our form does not impact your credit score. We perform only a soft credit inquiry during the matching process. However, if you accept an offer from a lender, that lender may perform a hard credit pull which could affect your score.',
  },
  {
    q: 'How fast can I receive funds?',
    a: 'Once you accept a lender\'s offer and complete their verification process, funds are typically deposited directly into your bank account as soon as the next business day. Timing may vary by lender and bank.',
  },
  {
    q: 'What credit score do I need to qualify?',
    a: 'Our lender network works with a wide range of credit profiles including fair and poor credit. There is no minimum credit score required to submit a request. However, your credit profile will affect the rates and terms you are offered.',
  },
  {
    q: 'Is there a fee to use Upstart Loans?',
    a: 'No. Our service is completely free to consumers. We are compensated by lenders when a match is made. You are never charged to submit a request or view loan offers.',
  },
  {
    q: 'What can I use the loan for?',
    a: 'Personal loans through our network can be used for a variety of purposes including debt consolidation, medical expenses, home improvement, car repairs, education costs, or unexpected emergencies.',
  },
  {
    q: 'What states do you serve?',
    a: 'Our lender network covers most U.S. states. However, loan availability may vary based on your state of residence. Some lenders may not operate in all states.',
  },
  {
    q: 'Is my information secure?',
    a: 'Yes. We use 256-bit SSL encryption to protect all data you submit. Your information is only shared with lenders in our network for the purpose of finding you a loan match.',
  },
  {
    q: 'What if I am not matched with a lender?',
    a: 'If we are unable to match you with a lender from our network, you will be notified and we may present you with alternative financial resources that could help.',
  },
  {
    q: 'Can I repay my loan early?',
    a: 'Most lenders in our network do not charge prepayment penalties, meaning you can pay off your loan early without extra fees. Always confirm this directly with your lender before signing.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-gray-200 rounded-lg bg-white overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left gap-4"
      >
        <span className="text-sm font-semibold text-gray-800">{q}</span>
        {open
          ? <ChevronUp size={16} className="text-gray-400 flex-shrink-0" />
          : <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />
        }
      </button>
      {open && (
        <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed border-t border-gray-100">
          <p className="pt-3">{a}</p>
        </div>
      )}
    </div>
  )
}

export default function FAQs({ onStart }) {
  return (
    <main className="flex-1 bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">Frequently Asked Questions</h1>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            Have questions? We've got answers. If you don't find what you're looking for, feel free to contact us.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-3">
        {faqs.map((faq, i) => <FAQItem key={i} {...faq} />)}
      </div>

      <div className="text-center py-10 px-4">
        <p className="text-gray-500 text-sm mb-4">Still have questions? We're happy to help.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => onStart()}
            className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-8 py-3.5 rounded transition-colors">
            Apply Now — It's Free <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </main>
  )
}
