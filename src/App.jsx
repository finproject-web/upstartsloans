import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import LoanForm from './components/LoanForm'
import SuccessPage from './components/SuccessPage'
import Footer from './components/Footer'
import HowItWorks from './components/HowItWorks'
import RatesFees from './components/RatesFees'
import FAQs from './components/FAQs'
import AdvertisingDisclosure from './components/AdvertisingDisclosure'
import Contact from './components/Contact'

export default function App() {
  const [page, setPage] = useState('home')
  const [showForm, setShowForm] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [selectedAmount, setSelectedAmount] = useState('')

  const handleStart = (amount = '') => {
    setSelectedAmount(amount)
    setShowForm(true)
    setPage('home')
    setSubmitted(false)
    window.scrollTo(0, 0)
  }

  const handleNavigate = (p) => {
    setPage(p)
    setShowForm(false)
    setSubmitted(false)
    window.scrollTo(0, 0)
  }

  const renderPage = () => {
    if (showForm && !submitted) {
      return <LoanForm selectedAmount={selectedAmount} onGoBack={() => setShowForm(false)} onSuccess={() => { setShowForm(false); setSubmitted(true) }} />
    }
    if (submitted) return <SuccessPage />
    switch (page) {
      case 'how-it-works':        return <HowItWorks onStart={handleStart} />
      case 'rates-fees':          return <RatesFees onStart={handleStart} />
      case 'faqs':                return <FAQs onStart={handleStart} />
      case 'advertising-disclosure': return <AdvertisingDisclosure />
      case 'contact':             return <Contact />
      default:                    return <Hero onStart={handleStart} />
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header currentPage={page} onNavigate={handleNavigate} onStart={handleStart} />
      {renderPage()}
      <Footer onNavigate={handleNavigate} />
    </div>
  )
}
