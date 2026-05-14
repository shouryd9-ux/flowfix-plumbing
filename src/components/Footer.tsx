import { Link } from 'react-router-dom'
import { Droplets, Phone, Mail, MapPin, Clock, Facebook, Instagram, ArrowRight } from 'lucide-react'

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Our Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

const services = [
  'Pipe Repair & Replacement',
  'Drain Cleaning',
  'Water Heater Services',
  'Bathroom Fitting',
  'Leak Detection',
  'Emergency Plumbing',
]

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-accent-500 to-accent-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-2xl lg:text-3xl font-bold font-display">Need Emergency Plumbing?</h3>
              <p className="text-white/90 mt-2">We're available 24/7 across Mumbai, Navi Mumbai & Thane</p>
            </div>
            <a
              href="tel:+919876543210"
              className="flex items-center gap-3 px-8 py-4 bg-white text-accent-600 font-bold rounded-xl hover:shadow-xl transition-shadow"
            >
              <Phone className="w-5 h-5" />
              <span>Call +91 98765 43210</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold text-white tracking-tight">FlowFix</span>
                <span className="text-xs text-gray-400 block -mt-0.5">Plumbing Services</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm mt-4 leading-relaxed">
              Mumbai's most trusted plumbing service since 2021. Professional, reliable, and always on time.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="#" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 text-sm hover:text-accent-400 transition-colors flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-5">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link to="/services" className="text-gray-400 text-sm hover:text-accent-400 transition-colors flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Shop No. 12, Andheri West, Mumbai, Maharashtra</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent-400 shrink-0" />
                <a href="tel:+919876543210" className="text-gray-400 text-sm hover:text-accent-400 transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent-400 shrink-0" />
                <a href="mailto:contact@flowfixplumbing.in" className="text-gray-400 text-sm hover:text-accent-400 transition-colors">contact@flowfixplumbing.in</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Mon–Sat: 8 AM – 9 PM<br/>Emergency: 24/7</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>© 2024 FlowFix Plumbing Services. All rights reserved.</p>
            <p>Designed with care by FlowFix Team</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
