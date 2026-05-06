import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useScrollAnimation, fadeUp, staggerContainer } from '../hooks/useScrollAnimation'

export default function CTABanner() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="container-max">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-brand-500 to-teal-400" />
          <div className="absolute inset-0 grid-bg opacity-20" />
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/20 blur-[80px]"
          />
          <motion.div
            animate={{ scale: [1.3, 1, 1.3], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
            className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white/10 blur-[80px]"
          />

          {/* Content */}
          <div className="relative z-10 px-8 sm:px-16 py-16 sm:py-20 text-center">
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-mono font-medium mb-6"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Limited Spots Available This Quarter
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="font-display font-800 text-4xl sm:text-5xl lg:text-6xl text-white mb-5 tracking-tight max-w-3xl mx-auto"
            >
              Stop Losing Customers to Your Competitors
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-white/80 text-xl font-body font-light max-w-2xl mx-auto mb-10"
            >
              Every day you wait is revenue left on the table. Let's build your growth engine — starting this week.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-display font-700 text-brand-600 bg-white hover:bg-slate-50 transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl text-base"
              >
                Claim Your Free Strategy Session
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              </button>
              <button
                onClick={() => document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-display font-600 text-white border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-300 hover:scale-105 text-base"
              >
                See Case Studies
              </button>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="text-white/60 text-sm mt-6"
            >
              No credit card required · 100% free consultation · Results guaranteed
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
