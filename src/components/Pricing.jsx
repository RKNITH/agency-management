import { motion } from 'framer-motion'
import { CheckCircle, Sparkles, ArrowRight } from 'lucide-react'
import { useScrollAnimation, fadeUp, staggerContainer } from '../hooks/useScrollAnimation'
import { pricing } from '../data'

function PricingCard({ plan, index }) {
  const { ref, isInView } = useScrollAnimation()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.95 }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative rounded-3xl p-8 flex flex-col transition-all duration-300 hover:-translate-y-2 ${
        plan.highlight
          ? 'bg-gradient-to-b from-brand-500/20 to-brand-600/5 border-2 border-brand-500/40 shadow-2xl shadow-brand-500/20'
          : 'glass border border-white/10 hover:border-white/20'
      }`}
    >
      {/* Badge */}
      {plan.badge && (
        <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-mono font-medium flex items-center gap-1.5 ${
          plan.highlight
            ? 'bg-brand-500 text-dark-950'
            : 'bg-white/10 border border-white/20 text-slate-300'
        }`}>
          <Sparkles className="w-3 h-3" />
          {plan.badge}
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h3 className="font-display font-800 text-2xl text-white mb-1">{plan.name}</h3>
        <p className="text-slate-400 text-sm">{plan.tagline}</p>
      </div>

      {/* Price */}
      <div className="mb-8">
        {plan.price === 'Custom' ? (
          <div className="font-display font-800 text-4xl text-white">Custom</div>
        ) : (
          <div className="flex items-end gap-1">
            <span className="text-slate-400 text-xl font-body">$</span>
            <span className={`font-display font-800 text-5xl ${plan.highlight ? 'gradient-text' : 'text-white'}`}>
              {plan.price}
            </span>
            <span className="text-slate-400 text-sm font-body pb-1">{plan.period}</span>
          </div>
        )}
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-8 flex-1">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 text-sm text-slate-300">
            <CheckCircle className={`w-4 h-4 flex-shrink-0 ${plan.highlight ? 'text-brand-400' : 'text-slate-500'}`} />
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
        className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-display font-semibold text-sm transition-all duration-300 hover:scale-105 active:scale-95 ${
          plan.highlight
            ? 'btn-primary shadow-xl shadow-brand-500/30'
            : 'btn-secondary'
        }`}
      >
        {plan.cta}
        <ArrowRight className="w-4 h-4" />
      </button>
    </motion.div>
  )
}

export default function Pricing() {
  const { ref, isInView } = useScrollAnimation()

  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />

      <div className="container-max relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium mb-4">
            PRICING
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display font-800 text-4xl sm:text-5xl lg:text-6xl text-white mb-5 tracking-tight">
            Transparent Pricing,{' '}
            <span className="gradient-text">Real Value</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-slate-400 text-lg leading-relaxed">
            No hidden fees. No long-term lock-ins. Just results-driven investment that pays for itself.
          </motion.p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          {pricing.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-slate-500 text-sm mt-10"
        >
          All plans include onboarding, strategy sessions, and performance reporting. Cancel anytime.
        </motion.p>
      </div>
    </section>
  )
}
