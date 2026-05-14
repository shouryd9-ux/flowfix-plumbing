import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.phone) {
      setError('Please fill in your name and phone number.')
      return
    }
    setError('')
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', phone: '', email: '', service: '', message: '' })
    }, 4000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-navy-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.3),transparent_50%)]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-3xl mx-auto">
            <span className="text-accent-400 font-semibold text-sm uppercase tracking-wider">Contact Us</span>
            <h1 className="mt-4 text-4xl lg:text-5xl font-bold font-display text-white">Get In Touch</h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              Have a plumbing issue or need a quote? Reach out to us and we'll get back to you within minutes.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <ScrollReveal className="lg:col-span-2">
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-navy-900">Contact Information</h2>
                  <p className="mt-2 text-navy-700">Reach us through any of these channels. We're always here to help.</p>
                </div>

                <div className="space-y-6">
                  <a href="tel:+919876543210" className="flex items-start gap-4 p-5 rounded-2xl bg-cream-50 hover:bg-accent-500/5 transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center shrink-0 group-hover:bg-accent-500/20 transition-colors">
                      <Phone className="w-6 h-6 text-accent-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy-900">Phone</h3>
                      <p className="text-navy-700 mt-1">+91 98765 43210</p>
                      <p className="text-sm text-accent-500 mt-1">24/7 Emergency Line</p>
                    </div>
                  </a>

                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 p-5 rounded-2xl bg-cream-50 hover:bg-green-50 transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shrink-0 group-hover:bg-green-200 transition-colors">
                      <MessageCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy-900">WhatsApp</h3>
                      <p className="text-navy-700 mt-1">+91 98765 43210</p>
                      <p className="text-sm text-green-600 mt-1">Chat with us anytime</p>
                    </div>
                  </a>

                  <a href="mailto:contact@flowfixplumbing.in" className="flex items-start gap-4 p-5 rounded-2xl bg-cream-50 hover:bg-accent-500/5 transition-colors group">
                    <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center shrink-0 group-hover:bg-accent-500/20 transition-colors">
                      <Mail className="w-6 h-6 text-accent-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy-900">Email</h3>
                      <p className="text-navy-700 mt-1">contact@flowfixplumbing.in</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-cream-50">
                    <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-accent-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy-900">Address</h3>
                      <p className="text-navy-700 mt-1">Shop No. 12, Andheri West, Mumbai, Maharashtra</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-cream-50">
                    <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-accent-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy-900">Working Hours</h3>
                      <p className="text-navy-700 mt-1">Mon – Sat: 8:00 AM – 9:00 PM</p>
                      <p className="text-sm text-accent-500 mt-1 font-medium">Emergency: 24/7 Available</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal direction="right" className="lg:col-span-3">
              <div className="bg-cream-50 rounded-3xl p-8 lg:p-10">
                <h2 className="text-2xl font-bold text-navy-900">Send Us a Message</h2>
                <p className="mt-2 text-navy-700">Fill out the form below and we'll respond within 30 minutes.</p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-8 p-8 bg-green-50 rounded-2xl text-center"
                  >
                    <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-green-800">Message Sent!</h3>
                    <p className="text-green-700 mt-2">Thank you for reaching out. Our team will contact you shortly.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    {error && (
                      <div className="flex items-center gap-2 p-4 bg-red-50 rounded-xl text-red-600 text-sm">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        {error}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-navy-900 mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-colors"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-900 mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-colors"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-colors"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">Service Needed</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-colors"
                      >
                        <option value="">Select a service</option>
                        <option value="pipe-repair">Pipe Repair & Replacement</option>
                        <option value="drain-cleaning">Drain Cleaning</option>
                        <option value="water-heater">Water Heater Services</option>
                        <option value="leak-detection">Leak Detection</option>
                        <option value="bathroom">Bathroom Fitting</option>
                        <option value="emergency">Emergency Plumbing</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-900 mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:border-accent-500 transition-colors resize-none"
                        placeholder="Describe your plumbing issue..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-8 py-4 btn-primary text-white font-bold rounded-xl text-lg"
                    >
                      <Send className="w-5 h-5" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-20 lg:py-28 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">Find Us</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold font-display text-navy-900">Our Location</h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="rounded-3xl overflow-hidden shadow-xl h-[400px] lg:h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1160984904!2d72.7410993271645!3d19.0821978394275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="FlowFix Plumbing Location"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
