import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn, Camera } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'

const galleryItems = [
  { id: 1, title: 'Bathroom Renovation', category: 'Renovation', desc: 'Complete bathroom plumbing overhaul in Bandra' },
  { id: 2, title: 'Kitchen Sink Installation', category: 'Installation', desc: 'Modern kitchen sink and faucet fitting' },
  { id: 3, title: 'Pipe Replacement', category: 'Repair', desc: 'Old galvanized pipes replaced with CPVC' },
  { id: 4, title: 'Water Heater Setup', category: 'Installation', desc: 'Instant water heater installation in Andheri' },
  { id: 5, title: 'Drain Cleaning', category: 'Maintenance', desc: 'High-pressure hydro jetting service' },
  { id: 6, title: 'Leak Repair', category: 'Repair', desc: 'Hidden slab leak detection and repair' },
  { id: 7, title: 'Shower Fitting', category: 'Installation', desc: 'Rain shower system installation' },
  { id: 8, title: 'Toilet Installation', category: 'Installation', desc: 'Western commode fitting with concealed plumbing' },
  { id: 9, title: 'Commercial Plumbing', category: 'Commercial', desc: 'Office building plumbing maintenance' },
]

const categories = ['All', 'Installation', 'Repair', 'Renovation', 'Maintenance', 'Commercial']

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory)

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-navy-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.3),transparent_50%)]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-3xl mx-auto">
            <span className="text-accent-400 font-semibold text-sm uppercase tracking-wider">Gallery</span>
            <h1 className="mt-4 text-4xl lg:text-5xl font-bold font-display text-white">Our Work in Action</h1>
            <p className="mt-6 text-lg text-gray-300 leading-relaxed">
              Browse through our portfolio of completed plumbing projects across Mumbai, Navi Mumbai, and Thane.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter */}
          <ScrollReveal className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/25'
                    : 'bg-cream-50 text-navy-700 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </ScrollReveal>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="group relative rounded-2xl overflow-hidden cursor-pointer"
                  onClick={() => setSelectedImage(item.id)}
                >
                  <div className="aspect-[4/3] bg-gray-200">
                    <img
                      src={`/images/gallery-${item.id}.jpg`}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <span className="text-accent-400 text-xs font-semibold uppercase tracking-wider">{item.category}</span>
                      <h3 className="text-white font-bold text-lg mt-1">{item.title}</h3>
                      <p className="text-gray-300 text-sm mt-1">{item.desc}</p>
                    </div>
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                      <ZoomIn className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <Camera className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-navy-700">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-navy-900/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={`/images/gallery-${selectedImage}.jpg`}
                alt="Gallery"
                className="w-full rounded-2xl"
              />
              <div className="mt-4 text-center">
                <h3 className="text-white font-bold text-xl">
                  {galleryItems.find(i => i.id === selectedImage)?.title}
                </h3>
                <p className="text-gray-400 mt-1">
                  {galleryItems.find(i => i.id === selectedImage)?.desc}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
