import React from 'react'
import { CheckCircle, Clock, Mail, Phone } from 'lucide-react'

export default function SuccessPage() {
  return (
    <div className="flex-1 flex items-center justify-center px-4 py-16"
      style={{ background: 'linear-gradient(120deg,#e8f0f7 0%,#dce8f5 40%,#cfe0f0 70%,#c2d8ec 100%)' }}>
      <div className="max-w-md w-full bg-white rounded shadow-lg border border-gray-200 animate-fade-slide">
        <div className="p-8 text-center">
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle size={34} className="text-green-600" />
            </div>
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Application Submitted!</h2>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">
            Thank you for applying. Your application has been received and is being matched with lenders in our network.
          </p>
          <div className="space-y-3 text-left">
            {[
              { icon: <Clock size={15} className="text-blue-500" />, bg: 'bg-blue-50', title: 'Review in Progress', desc: 'Our team is reviewing your application right now.' },
              { icon: <Mail size={15} className="text-blue-500" />, bg: 'bg-blue-50', title: 'Check Your Email', desc: "You'll receive an update at the email you provided." },
              { icon: <Phone size={15} className="text-green-600" />, bg: 'bg-green-50', title: 'Expect a Call', desc: 'A lender representative may contact you to discuss your offer.' },
            ].map((item, i) => (
              <div key={i} className={`flex gap-3 ${item.bg} rounded p-3 border border-gray-100`}>
                <div className="mt-0.5 flex-shrink-0">{item.icon}</div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{item.title}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-5 leading-relaxed">
            Processing typically takes 1–2 business days. Reference your email for confirmation details.
          </p>
        </div>
      </div>
    </div>
  )
}
