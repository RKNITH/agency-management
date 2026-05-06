import { motion } from 'framer-motion'
import { ArrowUpRight, TrendingUp } from 'lucide-react'
import { useScrollAnimation, fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import { portfolio } from '../data'

function PortfolioCard({ item, index }) {
  const { ref, isInView } = useScrollAnimation()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ delay: index * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-3xl overflow-hidden glass border border-white/10 hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl hover:shadow-brand-500/10"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent" />
        <div className={`absolute inset-0 bg-gradient-to-br ${item.color} to-transparent opacity-40`} />

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full bg-dark-900/80 backdrop-blur-sm border border-white/10 text-xs font-mono text-brand-400">
            {item.category}
          </span>
        </div>

        {/* Arrow */}
        <div className="absolute top-4 right-4 w-9 h-9 rounded-full glass border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:rotate-0 -rotate-45">
          <ArrowUpRight className="w-4 h-4 text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display font-700 text-xl text-white mb-2 group-hover:text-brand-300 transition-colors">
          {item.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-5">{item.description}</p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {item.metrics.map((metric) => (
            <div key={metric.label} className="text-center p-3 rounded-xl bg-white/5 border border-white/5">
              <div className="font-display font-700 text-brand-400 text-sm mb-0.5">{metric.value}</div>
              <div className="text-slate-500 text-xs leading-tight">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-mono text-slate-400 bg-white/5 border border-white/5">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Portfolio() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="portfolio" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-slate-950/50 to-dark-950" />

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-mono font-medium mb-4">
            CASE STUDIES
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display font-800 text-4xl sm:text-5xl lg:text-6xl text-white mb-5 tracking-tight">
            Real Brands,{' '}
            <span className="gradient-text">Real Results</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-slate-400 text-lg leading-relaxed">
            Don't take our word for it — see the numbers our clients report after working with us.
          </motion.p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolio.map((item, i) => (
            <PortfolioCard key={item.title} item={item} index={i} />
          ))}
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-3 p-4 rounded-2xl glass border border-white/10">
            <TrendingUp className="w-5 h-5 text-brand-400" />
            <span className="text-slate-300 text-sm">
              These results are typical for clients who commit to our full-service growth strategy.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
