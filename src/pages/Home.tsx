import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Phone, ArrowRight, Shield, Clock, Award, Wrench, Droplets,
  MapPin, ChevronDown, ChevronUp, Star, CheckCircle2, Users,
  ThumbsUp, Zap, HeartHandshake
} from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import AnimatedCounter from '../components/AnimatedCounter'

const services = [
  { icon: Wrench, title: 'Pipe Repair', desc: 'Expert pipe repair and replacement for leaks, bursts, and corrosion.' },
  { icon: Droplets, title: 'Drain Cleaning', desc: 'Professional drain unclogging and cleaning using advanced equipment.' },
  { icon: Zap, title: 'Water Heater', desc: 'Installation, repair, and maintenance of all water heater types.' },
  { icon: Shield, title: 'Leak Detection', desc: 'Advanced technology to detect hidden leaks without damaging walls.' },
  { icon: HeartHandshake, title: 'Bathroom Fitting', desc: 'Complete bathroom plumbing solutions from fixtures to fittings.' },
  { icon: Clock, title: 'Emergency Service', desc: '24/7 emergency plumbing response across all service areas.' },
]

const testimonials = [
  { name: 'Priya Mehta', role: 'Homeowner, Andheri', text: 'FlowFix fixed our burst pipe at 2 AM! Professional, fast, and fairly priced. Highly recommended!', rating: 5 },
  { name: 'Amit Patel', role: 'Restaurant Owner, Bandra', text: 'We use FlowFix for all our commercial plumbing needs. Always reliable and thorough work.', rating: 5 },
  { name: 'Sunita Rao', role: 'Apartment Resident, Thane', text: 'They installed our new bathroom fittings perfectly. Clean work and very courteous staff.', rating: 5 },
  { name: 'Rahul Khanna', role: 'Office Manager, Navi Mumbai', text: 'Regular maintenance contract with FlowFix keeps our office plumbing in top shape.', rating: 5 },
]

const whyChooseUs = [
  { icon: Clock, title: '24/7 Availability', desc: 'Round-the-clock emergency service whenever you need us.' },
  { icon: Award, title: 'Licensed Experts', desc: 'Certified plumbers with years of hands-on experience.' },
  { icon: ThumbsUp, title: 'Upfront Pricing', desc: 'No hidden charges. Transparent quotes before any work begins.' },
  { icon: Shield, title: 'Work Guarantee', desc: 'All our work comes with a satisfaction guarantee and warranty.' },
]

const serviceAreas = ['Mumbai', 'Navi Mumbai', 'Thane']

const beforeAfter = [
  { title: 'Bathroom Renovation', before: 'Old, leaking fixtures with rusty pipes', after: 'Modern fittings with new copper piping' },
  { title: 'Kitchen Plumbing', before: 'Clogged drains and low water pressure', after: 'Free-flowing drains with optimal pressure' },
  { title: 'Pipe Replacement', before: 'Corroded galvanized steel pipes', after: 'Durable CPVC piping system installed' },
]

const faqs = [
  { q: 'Do you offer emergency plumbing services?', a: 'Yes! We provide 24/7 emergency plumbing services across Mumbai, Navi Mumbai, and Thane. Our team is always ready to respond to urgent plumbing issues.' },
  { q: 'How quickly can you respond to a service call?', a: 'For emergency calls, we aim to reach you within 30-60 minutes depending on your location. For scheduled services, we offer same-day or next-day appointments.' },
  { q: 'What are your service charges?', a: 'We provide transparent upfront pricing with no hidden charges. Our technician will give you a detailed quote after inspecting the issue, and work only begins after your approval.' },
  { q: 'Do you provide warranty on your work?', a: 'Absolutely! All our repairs and installations come with a warranty. We stand behind our work and will fix any issues that arise from our service at no extra cost.' },
  { q: 'Which areas do you serve?', a: 'We serve all areas of Mumbai, Navi Mumbai, and Thane. Our mobile service units are strategically located to ensure quick response times across all these regions.' },
]

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-navy-900">
        <div className="absolute inset-0">
          <img
            src="/images/hero-plumbing.jpg"
            alt="Professional plumbing service"
            className="w-full h-full object-cover opacity-30"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent-500/20 rounded-full text-accent-400 text-sm font-medium mb-6"
            >
              <Shield className="w-4 h-4" />
              Mumbai's Most Trusted Plumbers Since 2021
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display text-white leading-tight"
            >
              Premium Plumbing
              <span className="text-accent-400"> Solutions</span> for Your Home & Business
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 text-lg text-gray-300 leading-relaxed"
            >
              Expert plumbing services across Mumbai, Navi Mumbai & Thane. From emergency repairs to complete installations — we fix it right the first time.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <a href="tel:+919876543210" className="inline-flex items-center justify-center gap-2 px-8 py-4 btn-primary text-white font-bold rounded-xl text-lg">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <Link to="/services" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors text-lg backdrop-blur-sm">
                Our Services
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12 flex items-center gap-8"
            >
              <div>
                <div className="text-3xl font-bold text-white"><AnimatedCounter end={2500} suffix="+" /></div>
                <div className="text-sm text-gray-400">Jobs Completed</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <div className="text-3xl font-bold text-white"><AnimatedCounter end={98} suffix="%" /></div>
                <div className="text-sm text-gray-400">Satisfaction Rate</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <div className="text-3xl font-bold text-white"><AnimatedCounter end={15} suffix="m" prefix="<" /></div>
                <div className="text-sm text-gray-400">Response Time</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">What We Do</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold font-display text-navy-900">Our Professional Services</h2>
            <p className="mt-4 text-navy-700">Comprehensive plumbing solutions tailored to your needs, delivered by certified experts.</p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 0.1}>
                <Link to="/services" className="group block p-6 lg:p-8 rounded-2xl bg-cream-50 border border-gray-100 card-hover">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center shadow-lg shadow-accent-500/20 group-hover:shadow-accent-500/40 transition-shadow">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-navy-900">{service.title}</h3>
                  <p className="mt-2 text-navy-700 text-sm leading-relaxed">{service.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-accent-500 font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">Why FlowFix</span>
              <h2 className="mt-3 text-3xl lg:text-4xl font-bold font-display text-navy-900">Why Mumbai Chooses FlowFix</h2>
              <p className="mt-4 text-navy-700 leading-relaxed">
                With over 2,500 completed jobs and a 98% customer satisfaction rate, we've built our reputation on reliability, quality, and transparency.
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {whyChooseUs.map((item, i) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0">
                      <item.icon className="w-6 h-6 text-accent-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy-900">{item.title}</h4>
                      <p className="text-sm text-navy-700 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-accent-500/20 to-ocean-500/20 rounded-3xl blur-2xl" />
                <img
                  src="/images/plumber-working.jpg"
                  alt="Professional plumber at work"
                  className="relative rounded-2xl shadow-2xl w-full object-cover h-[500px]"
                  loading="lazy"
                />
                <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <div className="font-bold text-navy-900">Verified Experts</div>
                      <div className="text-sm text-navy-700">Licensed & Insured</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">Testimonials</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold font-display text-navy-900">What Our Customers Say</h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="max-w-3xl mx-auto">
              <div className="bg-cream-50 rounded-3xl p-8 lg:p-12 relative">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-accent-400 fill-accent-400" />
                  ))}
                </div>
                <p className="text-lg lg:text-xl text-navy-800 leading-relaxed font-medium italic">
                  "{testimonials[activeTestimonial].text}"
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-white font-bold">
                    {testimonials[activeTestimonial].name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-navy-900">{testimonials[activeTestimonial].name}</div>
                    <div className="text-sm text-navy-700">{testimonials[activeTestimonial].role}</div>
                  </div>
                </div>
                <div className="flex gap-2 mt-8">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveTestimonial(i)}
                      className={`w-3 h-3 rounded-full transition-colors ${
                        i === activeTestimonial ? 'bg-accent-500' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-20 lg:py-28 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent-400 font-semibold text-sm uppercase tracking-wider">Service Areas</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold font-display text-white">We Serve Across Mumbai</h2>
            <p className="mt-4 text-gray-400">Our mobile service units cover the entire Mumbai metropolitan region.</p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {serviceAreas.map((area, i) => (
              <ScrollReveal key={area} delay={i * 0.1}>
                <div className="group p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-center">
                  <div className="w-16 h-16 rounded-2xl bg-accent-500/20 flex items-center justify-center mx-auto group-hover:bg-accent-500/30 transition-colors">
                    <MapPin className="w-8 h-8 text-accent-400" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-white">{area}</h3>
                  <p className="mt-2 text-gray-400 text-sm">Full coverage with fast response times</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="mt-12">
            <div className="rounded-2xl overflow-hidden h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1160984904!2d72.7410993271645!3d19.0821978394275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="FlowFix Service Areas"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Before/After */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">Our Work</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold font-display text-navy-900">Transformations That Speak</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {beforeAfter.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.15}>
                <div className="rounded-2xl overflow-hidden shadow-lg">
                  <div className="relative h-48 bg-gray-200">
                    <img
                      src={`/images/work-${i + 1}.jpg`}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-4 right-4 bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      AFTER
                    </div>
                  </div>
                  <div className="p-6 bg-cream-50">
                    <h3 className="font-bold text-navy-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-navy-700"><span className="text-red-500 font-medium">Before:</span> {item.before}</p>
                    <p className="mt-1 text-sm text-navy-700"><span className="text-green-600 font-medium">After:</span> {item.after}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28 bg-cream-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">FAQ</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold font-display text-navy-900">Frequently Asked Questions</h2>
          </ScrollReveal>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <span className="font-semibold text-navy-900 pr-4">{faq.q}</span>
                    {openFaq === i ? (
                      <ChevronUp className="w-5 h-5 text-accent-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-navy-700 shrink-0" />
                    )}
                  </button>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-5 pb-5 text-navy-700 leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-navy-900 to-navy-800 p-8 lg:p-16">
              <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
                <div className="text-center lg:text-left">
                  <h2 className="text-3xl lg:text-4xl font-bold font-display text-white">Ready to Fix Your Plumbing?</h2>
                  <p className="mt-3 text-gray-300 max-w-xl">Get a free quote today. No obligations, no hidden fees — just honest, professional service.</p>
                  <div className="mt-6 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                    <div className="flex items-center gap-2 text-gray-300 text-sm">
                      <Users className="w-4 h-4" />
                      <span>2,500+ Happy Customers</span>
                    </div>
                    <div className="hidden sm:block w-px h-4 bg-gray-600" />
                    <div className="flex items-center gap-2 text-gray-300 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>Same-Day Service</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="tel:+919876543210" className="inline-flex items-center justify-center gap-2 px-8 py-4 btn-primary text-white font-bold rounded-xl text-lg">
                    <Phone className="w-5 h-5" />
                    Call Now
                  </a>
                  <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors text-lg">
                    Get a Quote
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
