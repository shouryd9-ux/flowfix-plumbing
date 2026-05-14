import { Link } from 'react-router-dom'
import { Wrench, Droplets, Zap, Shield, HeartHandshake, Clock, ArrowRight, CheckCircle2, Phone } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

const servicesList = [
  {
    icon: Wrench,
    title: 'Pipe Repair & Replacement',
    shortDesc: 'Expert solutions for all pipe-related issues.',
    fullDesc: 'From minor leaks to complete pipe replacements, our certified plumbers handle all types of piping work. We work with copper, PVC, CPVC, and PEX pipes to ensure durable, long-lasting solutions for your home or business.',
    features: ['Leak detection & repair', 'Burst pipe emergency repair', 'Corroded pipe replacement', 'Repiping entire properties', 'Pressure testing'],
    price: 'From ₹999',
  },
  {
    icon: Droplets,
    title: 'Drain Cleaning',
    shortDesc: 'Professional unclogging and maintenance.',
    fullDesc: 'Clogged drains can cause serious problems if left untreated. Our advanced drain cleaning services use high-pressure water jetting and specialized equipment to clear even the toughest blockages and prevent future issues.',
    features: ['Hydro jetting', 'CCTV drain inspection', 'Grease trap cleaning', 'Sewer line cleaning', 'Preventive maintenance'],
    price: 'From ₹799',
  },
  {
    icon: Zap,
    title: 'Water Heater Services',
    shortDesc: 'Installation, repair & maintenance.',
    fullDesc: 'Whether you need a new water heater installed or your existing unit repaired, we handle all types — instant, storage, solar, and heat pump water heaters. We help you choose the right system for your needs and budget.',
    features: ['New installation', 'Repair & troubleshooting', 'Annual maintenance', 'Energy-efficient upgrades', 'Tankless water heaters'],
    price: 'From ₹1,499',
  },
  {
    icon: Shield,
    title: 'Leak Detection',
    shortDesc: 'Advanced technology for hidden leaks.',
    fullDesc: 'Hidden leaks can cause extensive damage before they become visible. Our non-invasive leak detection services use acoustic sensors, thermal imaging, and moisture meters to pinpoint leaks without damaging your walls or floors.',
    features: ['Acoustic leak detection', 'Thermal imaging', 'Moisture mapping', 'Slab leak detection', 'Underground leak location'],
    price: 'From ₹1,299',
  },
  {
    icon: HeartHandshake,
    title: 'Bathroom Fitting',
    shortDesc: 'Complete bathroom plumbing solutions.',
    fullDesc: 'From new construction to bathroom renovations, we provide complete plumbing solutions including fixture installation, piping, waterproofing, and drainage. We work with all major brands and ensure everything is installed to perfection.',
    features: ['Fixture installation', 'Shower & tub fitting', 'Toilet installation', 'Bathroom renovation plumbing', 'Waterproofing'],
    price: 'From ₹2,999',
  },
  {
    icon: Clock,
    title: 'Emergency Plumbing',
    shortDesc: '24/7 rapid response service.',
    fullDesc: 'Plumbing emergencies don\'t wait for business hours. Our emergency response team is available 24/7 across Mumbai, Navi Mumbai, and Thane. We arrive quickly, assess the situation, and fix the problem to minimize damage.',
    features: ['24/7 availability', '30-60 min response', 'Burst pipe repair', 'Flooding response', 'Temporary fixes & permanent solutions'],
    price: 'From ₹1,999',
  },
]

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-navy-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(249,115,22,0.3),transparent_50%)]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-3xl mx-auto">
            <span className="text-accent-400 font-semibold text-sm uppercase tracking-wider">Our Services</span>
            <h1 className="mt-4 text-4xl lg:text-5xl font-bold font-display text-white">Comprehensive Plumbing Solutions</h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              From routine maintenance to emergency repairs, we offer a full range of professional plumbing services tailored to your needs.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {servicesList.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 0.1}>
                <div className="group p-8 rounded-2xl bg-cream-50 border border-gray-100 card-hover h-full flex flex-col">
                  <div className="flex items-start justify-between">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center shadow-lg shadow-accent-500/20">
                      <service.icon className="w-7 h-7 text-white" />
                    </div>
                    <span className="px-3 py-1 bg-accent-500/10 text-accent-600 text-sm font-semibold rounded-full">
                      {service.price}
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-navy-900">{service.title}</h3>
                  <p className="mt-2 text-navy-700">{service.fullDesc}</p>
                  <div className="mt-6 space-y-2">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-navy-700">
                        <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto pt-6">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-accent-500 font-semibold hover:text-accent-600 transition-colors"
                    >
                      Book This Service <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">How It Works</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold font-display text-navy-900">Simple, Transparent Process</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Book a Call', desc: 'Call us or fill the contact form to schedule a service.' },
              { step: '02', title: 'Free Inspection', desc: 'Our plumber arrives and assesses the issue at no cost.' },
              { step: '03', title: 'Upfront Quote', desc: 'Receive a transparent quote before any work begins.' },
              { step: '04', title: 'Quality Work', desc: 'We complete the job with guaranteed workmanship.' },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 0.1}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center mx-auto shadow-lg shadow-accent-500/20">
                    <span className="text-white font-bold text-xl">{item.step}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-navy-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-navy-700">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="rounded-3xl bg-gradient-to-r from-accent-500 to-accent-600 p-8 lg:p-16 text-center">
              <h2 className="text-3xl lg:text-4xl font-bold font-display text-white">Not Sure What You Need?</h2>
              <p className="mt-4 text-white/90 max-w-xl mx-auto">
                Our experts can diagnose any plumbing issue and recommend the right solution. Call us for a free consultation.
              </p>
              <a
                href="tel:+919876543210"
                className="mt-8 inline-flex items-center gap-2 px-8 py-4 bg-white text-accent-600 font-bold rounded-xl hover:shadow-xl transition-shadow text-lg"
              >
                <Phone className="w-5 h-5" />
                Call +91 98765 43210
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
