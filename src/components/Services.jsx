import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { useScrollAnimation, fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import { services } from '../data'

function ServiceCard({ service, index }) {
  const { ref, isInView } = useScrollAnimation()
  const Icon = service.icon

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      transition={{ delay: index * 0.08 }}
      className={`relative group rounded-3xl p-6 border ${service.border} bg-gradient-to-br ${service.color} backdrop-blur-sm hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl cursor-pointer overflow-hidden`}
    >
      {/* Glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/5 to-transparent rounded-3xl" />

      {/* Icon */}
      <div className={`w-14 h-14 rounded-2xl ${service.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className={`w-7 h-7 ${service.iconColor}`} strokeWidth={1.5} />
      </div>

      {/* Content */}
      <h3 className="font-display font-700 text-xl text-white mb-3 group-hover:text-slate-50 transition-colors">
        {service.title}
      </h3>
      <p className="text-slate-400 text-sm leading-relaxed mb-5 group-hover:text-slate-300 transition-colors">
        {service.description}
      </p>

      {/* Features */}
      <ul className="space-y-2 mb-5">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-slate-400">
            <CheckCircle className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
            {f}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className={`flex items-center gap-1.5 text-sm font-medium ${service.iconColor} opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0`}>
        Learn More <ArrowRight className="w-4 h-4" />
      </div>
    </motion.div>
  )
}

export default function Services() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />

      <div className="container-max">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-mono font-medium mb-4">
            WHAT WE DO
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display font-800 text-4xl sm:text-5xl lg:text-6xl text-white mb-5 tracking-tight">
            Services Built to{' '}
            <span className="gradient-text">Scale You</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-slate-400 text-lg leading-relaxed">
            Every service we offer is engineered around one goal: measurable growth that impacts your bottom line.
          </motion.p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-slate-500 mb-4">Need a custom package tailored to your goals?</p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-secondary"
          >
            Let's Build Your Strategy <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
