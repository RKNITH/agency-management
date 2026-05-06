import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Phone, MapPin, CheckCircle, Loader2 } from 'lucide-react'
import { useScrollAnimation, fadeUp, staggerContainer, slideInLeft, slideInRight } from '../hooks/useScrollAnimation'

const services = [
  'Website Development', 'SEO Optimization', 'Ad Campaign Management',
  'Content Creation', 'Social Media Management', 'Video Editing', 'Full Package'
]

export default function Contact() {
  const { ref, isInView } = useScrollAnimation()
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', budget: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid email required'
    if (!form.message.trim()) e.message = 'Tell us about your project'
    return e
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1800))
    setSubmitting(false)
    setSubmitted(true)
  }

  const handleChange = (field, value) => {
    setForm(f => ({ ...f, [field]: value }))
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }))
  }

  const contactInfo = [
    { icon: Mail, label: 'Email Us', value: 'hello@nexaflow.agency', href: 'mailto:hello@nexaflow.agency' },
    { icon: Phone, label: 'Call Us', value: '+1 (555) 234-5678', href: 'tel:+15552345678' },
    { icon: MapPin, label: 'Find Us', value: 'San Francisco, CA 94102', href: '#' },
  ]

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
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
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-mono font-medium mb-4">
            GET IN TOUCH
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display font-800 text-4xl sm:text-5xl lg:text-6xl text-white mb-5 tracking-tight">
            Ready to{' '}
            <span className="gradient-text">Grow Together?</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-slate-400 text-lg">
            Fill out the form and a senior strategist will reach out within 24 hours with a custom growth plan.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left: Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInLeft}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 p-5 rounded-2xl glass border border-white/10 hover:border-brand-500/30 hover:bg-brand-500/5 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500/20 transition-colors">
                    <Icon className="w-5 h-5 text-brand-400" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-xs font-mono mb-1">{item.label}</div>
                    <div className="text-white font-medium group-hover:text-brand-300 transition-colors">{item.value}</div>
                  </div>
                </a>
              )
            })}

            {/* Trust signals */}
            <div className="p-5 rounded-2xl bg-brand-500/5 border border-brand-500/20">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-5 h-5 text-brand-400 flex-shrink-0" />
                <span className="text-slate-300 text-sm font-medium">Free Strategy Session</span>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle className="w-5 h-5 text-brand-400 flex-shrink-0" />
                <span className="text-slate-300 text-sm font-medium">No Commitment Required</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-brand-400 flex-shrink-0" />
                <span className="text-slate-300 text-sm font-medium">Reply within 24 Hours</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={slideInRight}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-3xl border border-brand-500/30 p-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 rounded-full bg-brand-500/20 border-2 border-brand-500 flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle className="w-10 h-10 text-brand-400" />
                </motion.div>
                <h3 className="font-display font-700 text-2xl text-white mb-3">Message Received!</h3>
                <p className="text-slate-400 leading-relaxed">
                  Thank you for reaching out. A senior strategist from our team will review your inquiry and get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="glass rounded-3xl border border-white/10 p-8 space-y-5">
                {/* Row 1 */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Full Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => handleChange('name', e.target.value)}
                      placeholder="John Smith"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all ${errors.name ? 'border-red-500/50' : 'border-white/10 focus:border-brand-500/50'}`}
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Work Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => handleChange('email', e.target.value)}
                      placeholder="john@company.com"
                      className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all ${errors.email ? 'border-red-500/50' : 'border-white/10 focus:border-brand-500/50'}`}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Company Name</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={e => handleChange('company', e.target.value)}
                      placeholder="Your Company"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Monthly Budget</label>
                    <select
                      value={form.budget}
                      onChange={e => handleChange('budget', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-dark-900 border border-white/10 text-slate-300 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all"
                    >
                      <option value="">Select budget range</option>
                      <option value="<2k">Under $2,000</option>
                      <option value="2-5k">$2,000 – $5,000</option>
                      <option value="5-10k">$5,000 – $10,000</option>
                      <option value="10k+">$10,000+</option>
                    </select>
                  </div>
                </div>

                {/* Service Select */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Services Interested In</label>
                  <div className="flex flex-wrap gap-2">
                    {services.map(s => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleChange('service', s)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all duration-200 ${
                          form.service === s
                            ? 'bg-brand-500/20 border-brand-500/50 text-brand-400'
                            : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-300'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Tell Us About Your Goals *</label>
                  <textarea
                    value={form.message}
                    onChange={e => handleChange('message', e.target.value)}
                    rows={4}
                    placeholder="What are you trying to achieve? What's your biggest digital marketing challenge right now?"
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-all resize-none ${errors.message ? 'border-red-500/50' : 'border-white/10 focus:border-brand-500/50'}`}
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full btn-primary justify-center py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
