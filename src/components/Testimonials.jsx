import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { useScrollAnimation, fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import { testimonials } from '../data'

export default function Testimonials() {
  const { ref, isInView } = useScrollAnimation()
  const [active, setActive] = useState(0)
  const [dir, setDir] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setDir(1)
      setActive(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goTo = (index) => {
    setDir(index > active ? 1 : -1)
    setActive(index)
  }

  const prev = () => {
    setDir(-1)
    setActive(p => (p - 1 + testimonials.length) % testimonials.length)
  }

  const next = () => {
    setDir(1)
    setActive(p => (p + 1) % testimonials.length)
  }

  const t = testimonials[active]

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-slate-950/30 to-dark-950" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-mono font-medium mb-4">
            TESTIMONIALS
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display font-800 text-4xl sm:text-5xl lg:text-6xl text-white mb-5 tracking-tight">
            What Our{' '}
            <span className="gradient-text">Clients Say</span>
          </motion.h2>
        </motion.div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="relative glass rounded-3xl border border-white/10 p-8 sm:p-12 overflow-hidden min-h-[280px]">
            {/* Quote icon */}
            <Quote className="absolute top-6 right-8 w-24 h-24 text-brand-500/10" />

            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={active}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-slate-200 text-xl sm:text-2xl font-body font-light leading-relaxed mb-8 text-balance">
                  "{t.text}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center font-display font-700 text-white text-sm flex-shrink-0`}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-display font-600 text-white">{t.name}</div>
                    <div className="text-slate-400 text-sm">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-brand-400/40 transition-all">
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === active ? 'w-8 h-2 bg-brand-400' : 'w-2 h-2 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button onClick={next} className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-brand-400/40 transition-all">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* All testimonials mini preview */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.name}
              onClick={() => goTo(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`p-4 rounded-2xl border transition-all duration-300 text-left ${
                i === active
                  ? 'border-brand-500/40 bg-brand-500/10'
                  : 'border-white/10 glass hover:border-white/20'
              }`}
            >
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-display font-700 mb-2`}>
                {t.avatar}
              </div>
              <div className="font-medium text-sm text-white truncate">{t.name}</div>
              <div className="text-slate-500 text-xs truncate">{t.role}</div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
