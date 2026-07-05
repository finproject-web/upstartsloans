import React from 'react'
import { Info, AlertCircle, ArrowRight } from 'lucide-react'

const tableRows = [
  { label: 'Loan Amounts', value: '$100 – $25,000' },
  { label: 'APR Range', value: '5.99% – 35.99%' },
  { label: 'Loan Terms', value: '3, 6, 12, 24, 36, 48, or 60 months' },
  { label: 'Origination Fee', value: '0% – 8% (varies by lender)' },
  { label: 'Prepayment Penalty', value: 'None (most lenders)' },
  { label: 'Late Payment Fee', value: 'Varies by lender (typically $15 – $30)' },
  { label: 'NSF / Returned Payment Fee', value: 'Varies by lender' },
  { label: 'Funding Time', value: 'As fast as 1 business day' },
]

export default function RatesFees({ onStart }) {
  return (
    <main className="flex-1 bg-gray-50">
      {/* Banner */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">Rates & Fees</h1>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            Upstart Loans is a connection service — not a lender. Actual rates and fees are set by individual lenders in our network.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">

        {/* Disclaimer box */}
        <div className="flex gap-3 bg-blue-50 border border-blue-100 rounded-lg p-4">
          <Info size={18} className="text-blue-500 flex-shrink-0 mt-0.5" />
          <p className="text-blue-700 text-sm leading-relaxed">
            Upstart Loans does not charge any fees directly to consumers. All rates, fees, and terms listed below are representative ranges based on our lender network. Your actual offer will depend on your credit profile, income, and the lender's own criteria.
          </p>
        </div>

        {/* Rate table */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800 text-base">Typical Loan Terms</h2>
          </div>
          <table className="w-full text-sm">
            <tbody>
              {tableRows.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-3.5 text-gray-600 font-medium w-1/2">{row.label}</td>
                  <td className="px-6 py-3.5 text-gray-800">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Example */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
          <h2 className="font-semibold text-gray-800 text-base mb-3">Representative Example</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-3">
            A loan of <strong className="text-gray-700">$5,000</strong> over <strong className="text-gray-700">36 months</strong> at an APR of <strong className="text-gray-700">18.99%</strong> would result in:
          </p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex justify-between border-b border-gray-100 pb-2"><span>Monthly Payment</span><span className="font-semibold text-gray-800">~$183</span></li>
            <li className="flex justify-between border-b border-gray-100 pb-2"><span>Total Interest Paid</span><span className="font-semibold text-gray-800">~$1,588</span></li>
            <li className="flex justify-between"><span>Total Amount Repaid</span><span className="font-semibold text-gray-800">~$6,588</span></li>
          </ul>
          <p className="text-gray-400 text-xs mt-3">* This is an example only. Actual terms vary by lender and individual applicant.</p>
        </div>

        {/* Warning */}
        <div className="flex gap-3 bg-amber-50 border border-amber-100 rounded-lg p-4">
          <AlertCircle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
          <p className="text-amber-700 text-sm leading-relaxed">
            <strong>Important:</strong> Personal loans are a financial commitment. We encourage all applicants to read the full loan agreement carefully before signing and to borrow only what you can comfortably repay. If you are struggling with debt, please seek advice from a nonprofit credit counseling agency.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center pt-2 pb-4">
          <button onClick={() => onStart()}
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-8 py-3.5 rounded transition-colors w-full sm:w-auto justify-center">
            Check Your Rate — No Credit Impact <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </main>
  )
}
