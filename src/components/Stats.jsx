import { motion } from 'framer-motion'
import { useCounter } from '../hooks/useCounter'
import { useScrollAnimation, fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import { stats } from '../data'

function StatItem({ stat }) {
  const { count, ref } = useCounter(stat.value, 2000, stat.decimals || 0)
  const Icon = stat.icon

  return (
    <div ref={ref} className="text-center group">
      <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mx-auto mb-5 group-hover:bg-brand-500/20 group-hover:scale-110 transition-all duration-300">
        <Icon className="w-8 h-8 text-brand-400" strokeWidth={1.5} />
      </div>
      <div className="font-display font-800 text-5xl sm:text-6xl gradient-text mb-2">
        {stat.decimals ? count.toFixed(stat.decimals) : Math.floor(count)}{stat.suffix}
      </div>
      <div className="text-slate-400 font-body font-medium">{stat.label}</div>
    </div>
  )
}

export default function Stats() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Bold background */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-900/20 via-dark-950 to-brand-900/20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent" />

      {/* Animated blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full bg-brand-500/10 blur-[80px]"
        />
        <motion.div
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full bg-accent-500/10 blur-[80px]"
        />
      </div>

      <div className="container-max relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-mono font-medium mb-4">
            BY THE NUMBERS
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display font-800 text-4xl sm:text-5xl text-white tracking-tight">
            The Results Speak{' '}
            <span className="gradient-text">For Themselves</span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  )
}
