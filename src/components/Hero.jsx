import { motion } from 'framer-motion'
import { ArrowRight, Play, Sparkles, TrendingUp, Users, Award } from 'lucide-react'
import { fadeUp, staggerContainer } from '../hooks/useScrollAnimation'

const floatingBadges = [
  { icon: TrendingUp, label: '+380% Traffic', color: 'text-brand-400', bg: 'bg-brand-500/10 border-brand-500/20', pos: 'top-1/4 -left-4 lg:left-8' },
  { icon: Award, label: 'Google Premier Partner', color: 'text-accent-400', bg: 'bg-accent-500/10 border-accent-500/20', pos: 'top-1/3 -right-4 lg:right-4' },
  { icon: Users, label: '250+ Happy Clients', color: 'text-violet-400', bg: 'bg-violet-500/10 border-violet-500/20', pos: 'bottom-1/3 -left-4 lg:left-4' },
]

export default function Hero() {
  const handleScroll = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg grid-bg">
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-500/20 blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-violet-500/15 blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-accent-500/10 blur-[120px]"
        />
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 pt-24 pb-16 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-brand-500/30 text-brand-400 text-sm font-mono font-medium mb-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-4 h-4" />
            </motion.div>
            #1 Digital Agency for Growth-Focused Brands
          </motion.div>

          {/* Headline */}
            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.1 }}
              className="font-display font-800 text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight text-white mb-6 text-balance"
            >
              We Turn Brands Into{' '}
              <span className="relative inline-block">
                <span className="gradient-text">Digital</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-brand-400 to-accent-400 rounded-full origin-left"
                />
              </span>{' '}
              Powerhouses
            </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-slate-400 text-xl sm:text-2xl font-body font-light leading-relaxed max-w-2xl mx-auto mb-10 text-balance"
          >
            Data-driven strategies, stunning design, and relentless execution.
            <span className="text-slate-200 font-medium"> Average client sees 3.8x ROI </span>
            within 90 days.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <button
              onClick={() => handleScroll('#contact')}
              className="btn-primary text-base px-8 py-4 rounded-2xl shadow-2xl shadow-brand-500/30 group"
            >
              Get Started Free
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowRight className="w-5 h-5" />
              </motion.span>
            </button>
            <button
              onClick={() => handleScroll('#portfolio')}
              className="group flex items-center gap-3 px-8 py-4 rounded-2xl font-display font-semibold text-slate-300 hover:text-white transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-full glass border border-white/20 flex items-center justify-center group-hover:border-brand-400/40 group-hover:bg-brand-500/10 transition-all duration-300">
                <Play className="w-4 h-4 ml-0.5" />
              </div>
              See Our Work
            </button>
          </motion.div>

          {/* Trust Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-500"
          >
            {['Google Premier Partner', 'Meta Business Partner', 'Clutch Top Agency 2024', 'G2 High Performer'].map((badge) => (
              <div key={badge} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                <span className="font-mono text-xs">{badge}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Floating Stats Card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 max-w-4xl mx-auto"
        >
          <div className="glass rounded-3xl border border-white/10 p-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { val: '250+', label: 'Brands Scaled', color: 'text-brand-400' },
              { val: '$40M+', label: 'Revenue Generated', color: 'text-accent-400' },
              { val: '3.8x', label: 'Average ROI', color: 'text-violet-400' },
              { val: '98%', label: 'Retention Rate', color: 'text-emerald-400' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <div className={`font-display font-800 text-3xl sm:text-4xl ${stat.color} mb-1`}>
                  {stat.val}
                </div>
                <div className="text-slate-500 text-sm font-body">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent pointer-events-none" />
    </section>
  )
}
