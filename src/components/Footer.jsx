import { useState } from 'react'
import { motion } from 'framer-motion'
import { Zap, Twitter, Linkedin, Instagram, Youtube, Github, ArrowRight, Send, CheckCircle } from 'lucide-react'
import { navLinks } from '../data'

const footerLinks = {
  Services: ['Website Development', 'SEO Optimization', 'Ad Management', 'Content Creation', 'Social Media', 'Video Editing'],
  Company: ['About Us', 'Case Studies', 'Blog', 'Careers', 'Press Kit'],
  Resources: ['Free Audit', 'ROI Calculator', 'Marketing Guide', 'SEO Checklist', 'Ad Playbook'],
}

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) setSubscribed(true)
  }

  const handleNavClick = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 to-dark-950" />

      <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 py-16 border-b border-white/5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <button onClick={() => handleNavClick('#home')} className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/30">
                <Zap className="w-5 h-5 text-dark-950" strokeWidth={2.5} />
              </div>
              <span className="font-display font-800 text-xl text-white">
                Nexa<span className="gradient-text">Flow</span>
              </span>
            </button>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              We're a full-service digital agency obsessed with one thing: growing your business through smart, data-driven marketing.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mb-8">
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-brand-400 hover:border-brand-400/30 transition-all duration-200 hover:scale-110"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>

            {/* Newsletter */}
            <div>
              <p className="text-slate-300 text-sm font-medium mb-3">Get weekly growth tips</p>
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-2 text-brand-400 text-sm"
                >
                  <CheckCircle className="w-4 h-4" />
                  Subscribed! Check your inbox.
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all min-w-0"
                  />
                  <button type="submit" className="btn-primary px-4 py-2.5 text-sm flex-shrink-0">
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-700 text-sm text-white mb-4 tracking-wide uppercase">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-slate-400 text-sm hover:text-brand-400 transition-colors duration-200 hover:translate-x-1 inline-block"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} NexaFlow Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
