import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useScrollAnimation, fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import { process } from '../data'

export default function Process() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-500/5 blur-[120px] pointer-events-none" />

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono font-medium mb-4">
            HOW WE WORK
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display font-800 text-4xl sm:text-5xl lg:text-6xl text-white mb-5 tracking-tight">
            From Discovery to{' '}
            <span className="gradient-text">Dominance</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-slate-400 text-lg">
            A proven 4-step framework that turns strategy into measurable growth.
          </motion.p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {process.map((step, i) => {
              const { ref: stepRef, isInView: stepInView } = useScrollAnimation()
              return (
                <motion.div
                  key={step.step}
                  ref={stepRef}
                  initial={{ opacity: 0, y: 50 }}
                  animate={stepInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative group"
                >
                  {/* Card */}
                  <div className="glass rounded-3xl p-6 border border-white/10 group-hover:border-brand-500/30 transition-all duration-300 h-full">
                    {/* Step Number */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="font-mono font-medium text-4xl text-brand-500/30 group-hover:text-brand-400/60 transition-colors">
                        {step.step}
                      </div>
                      <div className="text-xs font-mono text-slate-500 bg-white/5 px-2 py-1 rounded-lg">
                        {step.duration}
                      </div>
                    </div>

                    <h3 className="font-display font-700 text-lg text-white mb-3 group-hover:text-brand-300 transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow connector (desktop) */}
                  {i < process.length - 1 && (
                    <div className="hidden lg:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-brand-500/50" />
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
