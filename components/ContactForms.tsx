'use client'

import { useState } from 'react'

export function ContactForms() {
  const [fanFormStatus, setFanFormStatus] = useState('')
  const [bookingFormStatus, setBookingFormStatus] = useState('')
  const [newsletterStatus, setNewsletterStatus] = useState('')

  const handleFanSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFanFormStatus('Message sent to VME. We will respond shortly.')
    e.currentTarget.reset()
    setTimeout(() => setFanFormStatus(''), 3000)
  }

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setBookingFormStatus('Booking inquiry sent. We will respond shortly.')
    e.currentTarget.reset()
    setTimeout(() => setBookingFormStatus(''), 3000)
  }

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setNewsletterStatus('Subscribed! Connect this form to your ESP.')
    e.currentTarget.reset()
    setTimeout(() => setNewsletterStatus(''), 3000)
  }

  return (
    <>
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Fan Contact */}
        <div className="card">
          <h3 className="text-2xl font-bold mb-4">Fan contact</h3>
          <form onSubmit={handleFanSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500"
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500"
              required
            />
            <textarea
              placeholder="Your message"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 min-h-24"
              required
            />
            <button type="submit" className="button full">
              Send to VME
            </button>
            {fanFormStatus && <p className="text-green-400 text-sm">{fanFormStatus}</p>}
          </form>
        </div>

        {/* Booking */}
        <div className="card">
          <h3 className="text-2xl font-bold mb-4">Booking and business</h3>
          <form onSubmit={handleBookingSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Name / Company"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500"
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500"
              required
            />
            <input
              type="text"
              placeholder="Type (booking, press, sync)"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500"
              required
            />
            <textarea
              placeholder="Project details"
              className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 min-h-24"
              required
            />
            <button type="submit" className="button full">
              Submit inquiry
            </button>
            {bookingFormStatus && <p className="text-green-400 text-sm">{bookingFormStatus}</p>}
          </form>
        </div>
      </div>

      {/* Newsletter */}
      <div className="card">
        <h3 className="text-2xl font-bold mb-4">Newsletter</h3>
        <p className="text-gray-300 mb-4">Connect this form to Mailchimp, ConvertKit, or your ESP of choice.</p>
        <form onSubmit={handleNewsletterSubmit} className="flex gap-3">
          <input
            type="email"
            placeholder="Email address"
            className="flex-1 px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500"
            required
          />
          <button type="submit" className="button">
            Subscribe
          </button>
        </form>
        {newsletterStatus && <p className="text-green-400 text-sm mt-3">{newsletterStatus}</p>}
      </div>
    </>
  )
}
