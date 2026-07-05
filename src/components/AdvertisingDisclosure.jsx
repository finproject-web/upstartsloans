import React from 'react'
import { Info } from 'lucide-react'

export default function AdvertisingDisclosure() {
  return (
    <main className="flex-1 bg-gray-50">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3">Advertising Disclosure</h1>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            We believe in full transparency about how our service works and how we earn revenue.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">

        <div className="flex gap-3 bg-blue-50 border border-blue-100 rounded-lg p-4">
          <Info size={18} className="text-blue-500 flex-shrink-0 mt-0.5" />
          <p className="text-blue-700 text-sm leading-relaxed">
            Upstart Loans is a free consumer service. We are compensated by our lending partners — this does not increase the cost of any loan to you.
          </p>
        </div>

        {[
          {
            title: 'What We Are',
            body: 'Upstart Loans (upstartsloans.com) is an advertising-supported loan connection service. We are not a lender, bank, credit union, or financial institution. We do not originate loans, make credit decisions, or guarantee approval or any specific loan terms.',
          },
          {
            title: 'How We Make Money',
            body: 'We receive compensation from the lenders and financial companies whose offers appear on our platform. This compensation may influence which lenders we present and in what order. However, our editorial content and consumer guidance are independent of advertiser relationships.',
          },
          {
            title: 'Lender Relationships',
            body: 'Our lender network consists of third-party financial institutions. By submitting a request through our form, your information may be shared with one or more of these lenders. Each lender operates independently and is solely responsible for their own products, services, and compliance.',
          },
          {
            title: 'No Endorsement',
            body: 'The appearance of a lender on this platform does not constitute an endorsement or recommendation. We encourage consumers to independently research any lender before accepting a loan offer. Always read the full loan agreement before signing.',
          },
          {
            title: 'APR & Rate Disclosures',
            body: 'All APR, fee, and term information displayed on this site are estimates based on our lender network and are provided for informational purposes only. Actual rates depend on your individual credit profile, income, and the lender\'s own underwriting criteria. The rate range displayed is not a guarantee of any specific offer.',
          },
          {
            title: 'Third-Party Links',
            body: 'Our platform may contain links to third-party websites. We are not responsible for the content, accuracy, or privacy practices of those sites. Visiting third-party sites is done at your own risk.',
          },
          {
            title: 'Affiliate Disclosure',
            body: 'Some links on this website may be affiliate links. If you click on such a link and take a qualifying action (such as submitting an application), we may receive a commission. This does not affect the terms of any loan offered to you.',
          },
        ].map((section, i) => (
          <div key={i} className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
            <h2 className="font-semibold text-gray-800 text-base mb-2">{section.title}</h2>
            <p className="text-gray-500 text-sm leading-relaxed">{section.body}</p>
          </div>
        ))}

        <p className="text-gray-400 text-xs text-center pt-2">
          Last updated: July 2026. For questions, please <span className="text-teal-600 cursor-pointer underline">contact us</span>.
        </p>
      </div>
    </main>
  )
}
