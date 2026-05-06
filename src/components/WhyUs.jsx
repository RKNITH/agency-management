import { motion } from 'framer-motion'
import { useScrollAnimation, fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import { whyUs } from '../data'

function WhyCard({ item, index }) {
  const { ref, isInView } = useScrollAnimation()
  const Icon = item.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative p-6 rounded-2xl glass border border-white/10 hover:border-brand-500/30 hover:bg-brand-500/5 transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500/20 transition-colors duration-300">
          <Icon className="w-6 h-6 text-brand-400" strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="font-display font-700 text-lg text-white mb-2 group-hover:text-brand-300 transition-colors">
            {item.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-3">{item.description}</p>
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20">
            <span className="text-brand-400 text-xs font-mono font-medium">{item.stat}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function WhyUs() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="about" className="section-padding relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-mono font-medium mb-5">
              WHY NEXAFLOW
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display font-800 text-4xl sm:text-5xl lg:text-6xl text-white mb-6 tracking-tight leading-tight">
              Not Just an Agency.{' '}
              <span className="gradient-text">A Growth Partner.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-slate-400 text-lg leading-relaxed mb-8">
              Most agencies deliver work. We deliver outcomes. Our obsession with measurable results means we put our reputation on the line with every single client.
            </motion.p>

            {/* Timeline stats */}
            <motion.div variants={fadeUp} className="space-y-4">
              {[
                { label: 'Strategy & Planning', width: '95%', color: 'bg-brand-500' },
                { label: 'Creative Execution', width: '90%', color: 'bg-accent-500' },
                { label: 'Data & Analytics', width: '98%', color: 'bg-violet-500' },
                { label: 'Client Communication', width: '100%', color: 'bg-emerald-500' },
              ].map((bar, i) => (
                <div key={bar.label}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-300 font-medium">{bar.label}</span>
                    <span className="text-slate-500 font-mono">{bar.width}</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: bar.width }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full ${bar.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {whyUs.map((item, i) => (
              <WhyCard key={item.title} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
