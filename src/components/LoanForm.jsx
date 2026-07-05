import React, { useState } from 'react'
import { Shield, Lock, ChevronLeft, CheckCircle, Loader } from 'lucide-react'

const US_STATES = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware',
  'Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky',
  'Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi',
  'Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico',
  'New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania',
  'Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont',
  'Virginia','Washington','West Virginia','Wisconsin','Wyoming',
]

const formatSSN = (val) => {
  const d = val.replace(/\D/g,'').slice(0,9)
  if (d.length <= 3) return d
  if (d.length <= 5) return `${d.slice(0,3)}-${d.slice(3)}`
  return `${d.slice(0,3)}-${d.slice(3,5)}-${d.slice(5)}`
}

const formatPhone = (val) => {
  const d = val.replace(/\D/g,'').slice(0,10)
  if (d.length <= 3) return d
  if (d.length <= 6) return `(${d.slice(0,3)}) ${d.slice(3)}`
  return `(${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}`
}

function OptionBtn({ label, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full border rounded py-2.5 px-3 text-sm font-medium transition-all duration-150 text-left bg-white
        ${selected
          ? 'border-blue-500 text-blue-600 bg-blue-50'
          : 'border-gray-300 text-gray-700 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50'
        }`}
    >
      {label}
    </button>
  )
}

function StateSearch({ selected, onSelect }) {
  const [query, setQuery] = React.useState('')
  const filtered = US_STATES.filter(s => s.toLowerCase().includes(query.toLowerCase()))
  return (
    <div>
      <div className="relative mb-3">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input
          autoFocus
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search state..."
          className="w-full pl-8 pr-3 py-2.5 border border-gray-300 rounded text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400"
        />
        {query && (
          <button onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        )}
      </div>
      <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto pr-1">
        {filtered.length > 0
          ? filtered.map(s => (
              <OptionBtn key={s} label={s} selected={selected === s} onClick={() => onSelect(s)} />
            ))
          : <p className="col-span-2 text-center text-gray-400 text-sm py-4">No state found</p>
        }
      </div>
    </div>
  )
}

function CardShell({ question, subtitle, step, total, onBack, children, error }) {
  const pct = Math.round((step / total) * 100)
  return (
    <div className="w-full max-w-sm bg-white rounded-lg shadow-lg border border-gray-200 animate-fade-slide">
      <div className="p-5 sm:p-6">
        {/* Back */}
        <button onClick={onBack}
          className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 mb-4 transition-colors group">
          <ChevronLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          {step === 1 ? 'Back to Home' : 'Back'}
        </button>
        {/* Progress */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-400 mb-1">
            <span>Step {step} of {total}</span>
            <span>{pct}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5">
            <div className="h-1.5 rounded-full bg-blue-600 transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>
        {/* Question */}
        <h2 className="text-lg font-semibold text-gray-800 text-center mb-2 leading-snug">{question}</h2>
        {/* Why box */}
        <div className="bg-blue-50 border border-blue-100 rounded px-3 py-2 mb-4">
          <p className="text-blue-700 text-xs text-center leading-relaxed">{subtitle}</p>
        </div>
        {/* Content */}
        {children}
        {/* Error */}
        {error && (
          <div className="mt-2 bg-red-50 border border-red-200 rounded px-3 py-2">
            <p className="text-red-600 text-xs text-center">{error}</p>
          </div>
        )}
        {/* SSL */}
        <div className="flex flex-col items-center gap-1 mt-5">
          <div className="flex items-center gap-2 border-2 border-green-500 rounded px-3 py-1.5">
            <Shield size={18} className="text-green-600" fill="rgba(220,252,231,1)" />
            <div className="text-center">
              <p className="text-green-700 font-extrabold text-xs uppercase tracking-wider leading-tight">Secure</p>
              <p className="text-green-600 text-xs">SSL Encryption</p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-gray-400 text-xs">
            <Lock size={10} /><span>We use 256-bit SSL technology to encrypt your data</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const TOTAL = 20

export default function LoanForm({ onSuccess, onGoBack, selectedAmount = '' }) {
  const [step, setStep] = useState(selectedAmount ? 2 : 1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [d, setD] = useState({
    loanAmount: selectedAmount,
    loanPurpose: '',
    creditScore: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dob: '',
    ssn: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    housingStatus: '',
    yearsAtAddress: '',
    incomeSource: '',
    monthlyIncome: '',
    payFrequency: '',
    nextPayDate: '',
    employerName: '',
    yearsAtJob: '',
    bankName: '',
    accountType: '',
    routingNumber: '',
    accountNumber: '',
  })

  const set = (field, value) => { setError(''); setD(p => ({ ...p, [field]: value })) }

  const pick = (field, value, nextStep) => { set(field, value); setStep(nextStep) }

  const next = (requiredField, msg, nextStep) => {
    if (!d[requiredField]) { setError(msg || 'Please complete this field'); return }
    if (requiredField === 'email' && !/\S+@\S+\.\S+/.test(d.email)) { setError('Please enter a valid email'); return }
    if (requiredField === 'phone' && d.phone.replace(/\D/g,'').length < 10) { setError('Please enter a valid 10-digit phone number'); return }
    if (requiredField === 'ssn' && d.ssn.replace(/\D/g,'').length < 9) { setError('Please enter your full 9-digit SSN'); return }
    if (requiredField === 'zip' && d.zip.length < 5) { setError('Please enter a valid 5-digit ZIP'); return }
    if (requiredField === 'routingNumber' && d.routingNumber.length < 9) { setError('Routing number must be 9 digits'); return }
    setError(''); setStep(nextStep)
  }

  const back = () => {
    setError('')
    if (step === 1) { onGoBack(); return }
    setStep(s => s - 1)
  }

  const handleSubmit = async () => {
    setLoading(true)
    try {
      const form = new FormData()
      const payload = {
        firstName: d.firstName, lastName: d.lastName, email: d.email, phone: d.phone,
        dob: d.dob, ssn: d.ssn, loanAmount: d.loanAmount, loanPurpose: d.loanPurpose,
        creditScore: d.creditScore, address: d.address, city: d.city, state: d.state, zip: d.zip,
        housingStatus: d.housingStatus, yearsAtAddress: d.yearsAtAddress,
        incomeSource: d.incomeSource, monthlyIncome: d.monthlyIncome,
        payFrequency: d.payFrequency, nextPayDate: d.nextPayDate,
        employerName: d.employerName, yearsAtJob: d.yearsAtJob,
        bankName: d.bankName, accountType: d.accountType,
        routingNumber: d.routingNumber, accountNumber: d.accountNumber,
      }
      Object.entries(payload).forEach(([k, v]) => form.append(k, v))
      await fetch('https://script.google.com/macros/s/AKfycbyKShB97Ibp7K0iTjTxWKbHKxFRAP_17G0V9Y1x6bGrvixeRUuHhNSJBOOIw2RBr95M/exec', {
        method: 'POST',
        mode: 'no-cors',
        body: form,
      })
      onSuccess()
    } catch (e) {
      console.error(e)
      onSuccess()
    } finally {
      setLoading(false)
    }
  }

  const inp = (field) =>
    `w-full px-3 py-2.5 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-800 text-sm placeholder-gray-400 bg-white ${error && !d[field] ? 'border-red-400' : 'border-gray-300'}`

  return (
    <div className="flex-1 py-6 sm:py-10 px-3 sm:px-4"
      style={{ background: 'linear-gradient(120deg,#e8f0f7 0%,#dce8f5 40%,#cfe0f0 70%,#c2d8ec 100%)' }}>
      <div className="flex justify-center">

        {/* STEP 1 — Loan Amount */}
        {step === 1 && (
          <CardShell question="How Much Would You Like To Borrow?" subtitle="This helps us match you with lenders who offer the exact loan size you need. Selecting a range does not commit you to any amount." step={1} total={TOTAL} onBack={back} error={error}>
            <div className="grid grid-cols-2 gap-3">
              {['$100 - $500','$500 - $1,000','$1,000 - $2,500','$2,500 - $5,000','$5,000 - $10,000','$10,000 - $25,000'].map(a => (
                <OptionBtn key={a} label={a} selected={d.loanAmount === a} onClick={() => pick('loanAmount', a, 2)} />
              ))}
            </div>
          </CardShell>
        )}

        {/* STEP 2 — Loan Purpose */}
        {step === 2 && (
          <CardShell question="What Is The Loan For?" subtitle="Lenders use this to better understand your financial needs and may offer more favorable terms for certain purposes like debt consolidation or home improvement." step={2} total={TOTAL} onBack={back} error={error}>
            <div className="grid grid-cols-2 gap-3">
              {['Debt Consolidation','Home Improvement','Medical Expenses','Auto Repair','Business','Vacation','Wedding','Education','Emergency','Other'].map(p => (
                <OptionBtn key={p} label={p} selected={d.loanPurpose === p} onClick={() => pick('loanPurpose', p, 3)} />
              ))}
            </div>
          </CardShell>
        )}

        {/* STEP 3 — Credit Score */}
        {step === 3 && (
          <CardShell question="What Is Your Estimated Credit Score?" subtitle="Your credit score range helps us find lenders most likely to approve you. This is a self-reported estimate — no credit check is performed at this stage." step={3} total={TOTAL} onBack={back} error={error}>
            <div className="space-y-3">
              {['Excellent (720+)','Good (680-719)','Fair (640-679)','Poor (580-639)','Bad (below 580)'].map(c => (
                <OptionBtn key={c} label={c} selected={d.creditScore === c} onClick={() => pick('creditScore', c, 4)} />
              ))}
            </div>
          </CardShell>
        )}

        {/* STEP 4 — First Name */}
        {step === 4 && (
          <CardShell question="What Is Your First Name?" subtitle="Your legal first name is required so lenders can properly address your loan application and verify your identity." step={4} total={TOTAL} onBack={back} error={error}>
            <input className={inp('firstName')} placeholder="John" value={d.firstName} onChange={e => set('firstName', e.target.value)} autoFocus />
            <button onClick={() => next('firstName', 'Please enter your first name', 5)} className="btn-primary mt-4">Continue</button>
          </CardShell>
        )}

        {/* STEP 5 — Last Name */}
        {step === 5 && (
          <CardShell question="What Is Your Last Name?" subtitle="Your legal last name is needed so lenders can run an identity check and prepare your loan offer under the correct name." step={5} total={TOTAL} onBack={back} error={error}>
            <input className={inp('lastName')} placeholder="Smith" value={d.lastName} onChange={e => set('lastName', e.target.value)} autoFocus />
            <button onClick={() => next('lastName', 'Please enter your last name', 6)} className="btn-primary mt-4">Continue</button>
          </CardShell>
        )}

        {/* STEP 6 — Email */}
        {step === 6 && (
          <CardShell question="What Is Your Email Address?" subtitle="We'll send your loan offers and application status updates to this email. Lenders may also contact you here with approval details." step={6} total={TOTAL} onBack={back} error={error}>
            <input type="email" className={inp('email')} placeholder="john@example.com" value={d.email} onChange={e => set('email', e.target.value)} autoFocus />
            <button onClick={() => next('email', 'Please enter a valid email', 7)} className="btn-primary mt-4">Continue</button>
          </CardShell>
        )}

        {/* STEP 7 — Phone */}
        {step === 7 && (
          <CardShell question="What Is Your Phone Number?" subtitle="Lenders may call or text you to discuss your loan offer or verify details. Your number will never be sold or used for spam." step={7} total={TOTAL} onBack={back} error={error}>
            <input className={inp('phone')} placeholder="(555) 000-0000" value={d.phone} onChange={e => set('phone', formatPhone(e.target.value))} autoFocus />
            <button onClick={() => next('phone', 'Please enter a valid phone number', 8)} className="btn-primary mt-4">Continue</button>
          </CardShell>
        )}

        {/* STEP 8 — Date of Birth */}
        {step === 8 && (
          <CardShell question="What Is Your Date Of Birth?" subtitle="You must be at least 18 years old to apply. Your date of birth is used to confirm your age and verify your identity with lenders." step={8} total={TOTAL} onBack={back} error={error}>
            <input type="date" className={inp('dob')} value={d.dob} onChange={e => set('dob', e.target.value)} />
            <button onClick={() => next('dob', 'Please enter your date of birth', 9)} className="btn-primary mt-4">Continue</button>
          </CardShell>
        )}

        {/* STEP 9 — SSN */}
        {step === 9 && (
          <CardShell question="What Is Your Social Security Number?" subtitle="Your SSN is required by lenders to verify your identity and check your credit profile. It is encrypted with 256-bit SSL and never shared without your consent." step={9} total={TOTAL} onBack={back} error={error}>
            <input className={inp('ssn')} placeholder="XXX-XX-XXXX" value={d.ssn} onChange={e => set('ssn', formatSSN(e.target.value))} maxLength={11} autoFocus />
            <button onClick={() => next('ssn', 'Please enter a valid SSN', 10)} className="btn-primary mt-4">Continue</button>
          </CardShell>
        )}

        {/* STEP 10 — Street Address */}
        {step === 10 && (
          <CardShell question="What Is Your Street Address?" subtitle="Lenders need your home address to verify your identity and determine which loan products are available in your area." step={10} total={TOTAL} onBack={back} error={error}>
            <input className={inp('address')} placeholder="123 Main Street" value={d.address} onChange={e => set('address', e.target.value)} autoFocus />
            <button onClick={() => next('address', 'Please enter your street address', 11)} className="btn-primary mt-4">Continue</button>
          </CardShell>
        )}

        {/* STEP 11 — City */}
        {step === 11 && (
          <CardShell question="What City Do You Live In?" subtitle="Your city helps lenders confirm your residence and ensures you are matched with lenders who operate in your area." step={11} total={TOTAL} onBack={back} error={error}>
            <input className={inp('city')} placeholder="New York" value={d.city} onChange={e => set('city', e.target.value)} autoFocus />
            <button onClick={() => next('city', 'Please enter your city', 12)} className="btn-primary mt-4">Continue</button>
          </CardShell>
        )}

        {/* STEP 12 — State */}
        {step === 12 && (
          <CardShell question="What State Do You Live In?" subtitle="Loan availability, interest rates, and legal terms vary by state. Selecting your state ensures you only see offers you are eligible for." step={12} total={TOTAL} onBack={back} error={error}>
            <StateSearch selected={d.state} onSelect={s => pick('state', s, 13)} />
          </CardShell>
        )}

        {/* STEP 13 — ZIP */}
        {step === 13 && (
          <CardShell question="What Is Your ZIP Code?" subtitle="Your ZIP code pinpoints your location so lenders can confirm your address and offer you locally available loan products." step={13} total={TOTAL} onBack={back} error={error}>
            <input className={inp('zip')} placeholder="10001" maxLength={5} value={d.zip} onChange={e => set('zip', e.target.value.replace(/\D/g,''))} autoFocus />
            <button onClick={() => next('zip', 'Please enter a valid ZIP code', 14)} className="btn-primary mt-4">Continue</button>
          </CardShell>
        )}

        {/* STEP 14 — Housing Status */}
        {step === 14 && (
          <CardShell question="What Is Your Housing Status?" subtitle="Whether you rent or own your home gives lenders a better picture of your monthly expenses and financial stability, which can improve your offer." step={14} total={TOTAL} onBack={back} error={error}>
            <div className="space-y-3">
              {['Own','Rent','Live with Family','Other'].map(h => (
                <OptionBtn key={h} label={h} selected={d.housingStatus === h} onClick={() => pick('housingStatus', h, 15)} />
              ))}
            </div>
          </CardShell>
        )}

        {/* STEP 15 — Income Source */}
        {step === 15 && (
          <CardShell question="What Is Your Primary Income Source?" subtitle="Lenders need to know how you earn money to assess your ability to repay the loan. All income types including self-employed and benefits are accepted." step={15} total={TOTAL} onBack={back} error={error}>
            <div className="space-y-3">
              {['Full-time Employee','Part-time Employee','Self-Employed','Retired','Social Security / Disability','Unemployed','Other'].map(i => (
                <OptionBtn key={i} label={i} selected={d.incomeSource === i} onClick={() => pick('incomeSource', i, 16)} />
              ))}
            </div>
          </CardShell>
        )}

        {/* STEP 16 — Monthly Income */}
        {step === 16 && (
          <CardShell question="What Is Your Monthly Income?" subtitle="Enter your gross monthly income (before taxes). This helps lenders calculate how much you can comfortably borrow and repay each month." step={16} total={TOTAL} onBack={back} error={error}>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-semibold text-sm">$</span>
              <input className={`${inp('monthlyIncome')} pl-7`} placeholder="3,000" value={d.monthlyIncome} onChange={e => set('monthlyIncome', e.target.value.replace(/\D/g,''))} autoFocus />
            </div>
            <button onClick={() => next('monthlyIncome', 'Please enter your monthly income', 17)} className="btn-primary mt-4">Continue</button>
          </CardShell>
        )}

        {/* STEP 17 — Pay Frequency */}
        {step === 17 && (
          <CardShell question="How Often Do You Get Paid?" subtitle="Your pay schedule helps lenders structure a repayment plan that aligns with when you receive income, making repayment easier and more manageable." step={17} total={TOTAL} onBack={back} error={error}>
            <div className="grid grid-cols-2 gap-3">
              {['Weekly','Bi-Weekly','Semi-Monthly','Monthly'].map(f => (
                <OptionBtn key={f} label={f} selected={d.payFrequency === f} onClick={() => pick('payFrequency', f, 18)} />
              ))}
            </div>
          </CardShell>
        )}

        {/* STEP 18 — Next Pay Date */}
        {step === 18 && (
          <CardShell question="What Is Your Next Pay Date?" subtitle="Your next pay date helps lenders schedule the first repayment at the right time so you are never asked to pay before you receive your income." step={18} total={TOTAL} onBack={back} error={error}>
            <input type="date" className={inp('nextPayDate')} value={d.nextPayDate} onChange={e => set('nextPayDate', e.target.value)} />
            <button onClick={() => next('nextPayDate', 'Please select your next pay date', 19)} className="btn-primary mt-4">Continue</button>
          </CardShell>
        )}

        {/* STEP 19 — Bank Info */}
        {step === 19 && (
          <CardShell question="Where Should We Send Your Funds?" subtitle="Your bank details are used to deposit your approved loan directly into your account — usually within 1 business day. All data is encrypted with 256-bit SSL." step={19} total={TOTAL} onBack={back} error={error}>
            <div className="space-y-3">
              <input className={inp('bankName')} placeholder="Bank name (e.g. Chase)" value={d.bankName} onChange={e => set('bankName', e.target.value)} />
              <div className="grid grid-cols-2 gap-3">
                {['Checking','Savings'].map(t => (
                  <OptionBtn key={t} label={t} selected={d.accountType === t} onClick={() => set('accountType', t)} />
                ))}
              </div>
              <input className={inp('routingNumber')} placeholder="Routing number (9 digits)" maxLength={9} value={d.routingNumber} onChange={e => set('routingNumber', e.target.value.replace(/\D/g,''))} />
              <input className={inp('accountNumber')} placeholder="Account number" value={d.accountNumber} onChange={e => set('accountNumber', e.target.value.replace(/\D/g,''))} />
            </div>
            <button onClick={() => {
              if (!d.bankName) { setError('Please enter your bank name'); return }
              if (!d.accountType) { setError('Please select account type'); return }
              if (d.routingNumber.length < 9) { setError('Routing number must be 9 digits'); return }
              if (!d.accountNumber) { setError('Please enter your account number'); return }
              setError(''); setStep(20)
            }} className="btn-primary mt-4">Continue</button>
          </CardShell>
        )}

        {/* STEP 20 — Review & Submit */}
        {step === 20 && (
          <CardShell question="Review Your Application" subtitle="Please review everything below before submitting. Once submitted, your details are matched against our lender network and you may receive an offer within minutes." step={20} total={TOTAL} onBack={back} error={error}>
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {[
                ['Loan Amount', d.loanAmount], ['Purpose', d.loanPurpose], ['Credit Score', d.creditScore],
                ['Name', `${d.firstName} ${d.lastName}`], ['Email', d.email], ['Phone', d.phone],
                ['Date of Birth', d.dob], ['Address', `${d.address}, ${d.city}, ${d.state} ${d.zip}`],
                ['Housing', d.housingStatus], ['Income Source', d.incomeSource],
                ['Monthly Income', `$${d.monthlyIncome}`], ['Pay Frequency', d.payFrequency],
                ['Next Pay Date', d.nextPayDate], ['Bank', d.bankName],
                ['Account Type', d.accountType],
                ['Routing #', `****${d.routingNumber.slice(-4)}`],
                ['Account #', `****${d.accountNumber.slice(-4)}`],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between text-sm border-b border-gray-100 pb-1">
                  <span className="text-gray-500">{label}</span>
                  <span className="font-semibold text-gray-800 text-right max-w-[55%] truncate">{val}</span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-3 leading-relaxed">
              By submitting you agree to our Terms & Privacy Policy. This is not a guaranteed loan offer.
            </p>
            <button onClick={handleSubmit} disabled={loading} className="btn-primary mt-4 flex items-center justify-center gap-2">
              {loading ? <><Loader size={18} className="animate-spin" /> Submitting...</> : <><CheckCircle size={18} /> Submit Application</>}
            </button>
          </CardShell>
        )}

      </div>
    </div>
  )
}
