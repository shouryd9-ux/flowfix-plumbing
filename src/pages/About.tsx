import { motion } from 'framer-motion'
import { Shield, Award, Users, Clock, Heart, Target, TrendingUp, CheckCircle2 } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import AnimatedCounter from '../components/AnimatedCounter'

const stats = [
  { icon: Users, value: 2500, suffix: '+', label: 'Happy Customers' },
  { icon: Award, value: 3, suffix: '+', label: 'Years Experience' },
  { icon: Shield, value: 98, suffix: '%', label: 'Satisfaction Rate' },
  { icon: Clock, value: 15, suffix: ' min', label: 'Avg Response' },
]

const values = [
  { icon: Heart, title: 'Customer First', desc: 'Every decision we make puts our customers needs at the center. Your satisfaction is our ultimate goal.' },
  { icon: Target, title: 'Quality Focused', desc: 'We never compromise on quality. Every repair, installation, and service meets the highest standards.' },
  { icon: TrendingUp, title: 'Continuous Improvement', desc: 'We constantly upgrade our skills and equipment to deliver the best plumbing solutions available.' },
  { icon: Shield, title: 'Integrity & Trust', desc: 'Transparent pricing, honest assessments, and reliable service — thats the FlowFix promise.' },
]

const milestones = [
  { year: '2021', title: 'Founded', desc: 'FlowFix Plumbing Services was established by Rajesh Sharma with a vision to provide premium plumbing services in Mumbai.' },
  { year: '2022', title: 'Team Expansion', desc: 'Grew to a team of 10 certified plumbers and expanded service coverage to Navi Mumbai and Thane.' },
  { year: '2023', title: '1,000+ Jobs', desc: 'Completed over 1,000 successful plumbing jobs with a 98% customer satisfaction rate.' },
  { year: '2024', title: 'Industry Leader', desc: 'Recognized as one of Mumbais top-rated plumbing services with 24/7 emergency response.' },
]

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-navy-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.3),transparent_50%)]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-3xl mx-auto">
            <span className="text-accent-400 font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h1 className="mt-4 text-4xl lg:text-5xl font-bold font-display text-white">Mumbai's Trusted Plumbing Experts</h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              Founded in 2021 by Rajesh Sharma, FlowFix Plumbing Services has grown from a one-person operation to one of Mumbai's most respected plumbing companies. Our mission is simple: deliver premium plumbing services with honesty, professionalism, and unmatched customer care.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="text-center p-6 rounded-2xl bg-cream-50">
                  <div className="w-14 h-14 rounded-xl bg-accent-500/10 flex items-center justify-center mx-auto">
                    <stat.icon className="w-7 h-7 text-accent-500" />
                  </div>
                  <div className="mt-4 text-3xl font-bold text-navy-900">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-1 text-sm text-navy-700">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-28 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <img
                src="/images/about-team.jpg"
                alt="FlowFix team"
                className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
                loading="lazy"
              />
            </ScrollReveal>
            <ScrollReveal direction="right">
              <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">Our Story</span>
              <h2 className="mt-3 text-3xl lg:text-4xl font-bold font-display text-navy-900">From a Single Truck to Mumbai's Finest</h2>
              <p className="mt-4 text-navy-700 leading-relaxed">
                Rajesh Sharma started FlowFix with nothing but a toolbox, a second-hand van, and a commitment to doing plumbing the right way. What began as a one-man operation in Andheri West has blossomed into a full-service plumbing company serving thousands of homes and businesses across the Mumbai metropolitan region.
              </p>
              <p className="mt-4 text-navy-700 leading-relaxed">
                Today, our team of certified plumbers handles everything from minor leak repairs to complete bathroom renovations. We've built our reputation on being there when our customers need us most — whether it's a burst pipe at midnight or a scheduled installation on a busy weekday.
              </p>
              <div className="mt-8 space-y-4">
                {['Licensed & Insured Professionals', 'Transparent Upfront Pricing', '24/7 Emergency Response', 'Workmanship Guarantee'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-500 shrink-0" />
                    <span className="text-navy-800 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">Our Values</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold font-display text-navy-900">What Drives Us Every Day</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.1}>
                <div className="flex gap-5 p-6 rounded-2xl bg-cream-50 border border-gray-100 card-hover">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center shrink-0 shadow-lg shadow-accent-500/20">
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy-900">{value.title}</h3>
                    <p className="mt-2 text-navy-700 text-sm leading-relaxed">{value.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent-400 font-semibold text-sm uppercase tracking-wider">Our Journey</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold font-display text-white">Milestones That Define Us</h2>
          </ScrollReveal>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-white/20 lg:-translate-x-px" />
            {milestones.map((milestone, i) => (
              <ScrollReveal key={milestone.year} delay={i * 0.15}>
                <div className={`relative flex items-start gap-8 mb-12 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className="hidden lg:block w-1/2" />
                  <div className="absolute left-8 lg:left-1/2 w-4 h-4 rounded-full bg-accent-500 border-4 border-navy-900 -translate-x-1.5 mt-1.5 lg:-translate-x-2" />
                  <div className="ml-16 lg:ml-0 lg:w-1/2 lg:px-12">
                    <div className="inline-block px-3 py-1 bg-accent-500/20 rounded-full text-accent-400 text-sm font-bold mb-2">
                      {milestone.year}
                    </div>
                    <h3 className="text-xl font-bold text-white">{milestone.title}</h3>
                    <p className="mt-2 text-gray-400 text-sm leading-relaxed">{milestone.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent-500 font-semibold text-sm uppercase tracking-wider">Leadership</span>
            <h2 className="mt-3 text-3xl lg:text-4xl font-bold font-display text-navy-900">Meet the Founder</h2>
          </ScrollReveal>
          <ScrollReveal>
            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
                <div className="h-64 bg-gradient-to-br from-navy-800 to-navy-900 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-white text-4xl font-bold shadow-xl">
                    RS
                  </div>
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-navy-900">Rajesh Sharma</h3>
                  <p className="text-accent-500 font-medium">Founder & Lead Plumber</p>
                  <p className="mt-4 text-navy-700 leading-relaxed">
                    With over a decade of experience in the plumbing industry, Rajesh founded FlowFix with a simple mission: to bring professionalism and reliability to plumbing services in Mumbai. His hands-on approach and commitment to quality have made FlowFix the go-to choice for homeowners and businesses alike.
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-6 text-sm text-navy-700">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accent-500" />
                      Licensed Professional
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-accent-500" />
                      10+ Years Experience
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
