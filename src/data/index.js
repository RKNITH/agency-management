import {
  Globe, Search, Megaphone, PenTool, Share2, Video,
  TrendingUp, Users, Award, Zap, Shield, BarChart3,
  CheckCircle, Star, ArrowRight
} from 'lucide-react'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const services = [
  {
    icon: Globe,
    title: 'Website Development',
    description: 'High-performance, conversion-optimized websites built with cutting-edge tech. From sleek landing pages to complex web apps.',
    features: ['Custom Design', 'Mobile-First', 'Lightning Fast', 'SEO Ready'],
    color: 'from-brand-500/20 to-brand-600/10',
    border: 'border-brand-500/20',
    iconBg: 'bg-brand-500/15',
    iconColor: 'text-brand-400',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    description: 'Dominate search rankings with our data-driven SEO strategies. Technical audits, content optimization, and authority building.',
    features: ['Technical SEO', 'Keyword Strategy', 'Link Building', 'Analytics'],
    color: 'from-violet-500/20 to-violet-600/10',
    border: 'border-violet-500/20',
    iconBg: 'bg-violet-500/15',
    iconColor: 'text-violet-400',
  },
  {
    icon: Megaphone,
    title: 'Ad Campaign Management',
    description: 'ROI-focused paid advertising across Google, Meta, LinkedIn & more. We make every dollar count with precision targeting.',
    features: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'A/B Testing'],
    color: 'from-accent-500/20 to-accent-600/10',
    border: 'border-accent-500/20',
    iconBg: 'bg-accent-500/15',
    iconColor: 'text-accent-400',
  },
  {
    icon: PenTool,
    title: 'Content Creation',
    description: 'Strategic content that educates, engages, and converts. Blog posts, whitepapers, email sequences, and more.',
    features: ['Blog Content', 'Copywriting', 'Email Sequences', 'Whitepapers'],
    color: 'from-pink-500/20 to-pink-600/10',
    border: 'border-pink-500/20',
    iconBg: 'bg-pink-500/15',
    iconColor: 'text-pink-400',
  },
  {
    icon: Share2,
    title: 'Social Media Management',
    description: 'Build a powerful brand presence across all platforms. Content calendars, community management, and growth strategies.',
    features: ['Multi-Platform', 'Content Calendar', 'Community Mgmt', 'Growth Hacking'],
    color: 'from-sky-500/20 to-sky-600/10',
    border: 'border-sky-500/20',
    iconBg: 'bg-sky-500/15',
    iconColor: 'text-sky-400',
  },
  {
    icon: Video,
    title: 'Video Editing & Production',
    description: 'Cinematic video content that stops the scroll. Reels, explainers, testimonials, and brand videos that convert.',
    features: ['Short-Form Reels', 'Explainer Videos', 'Brand Films', 'Motion Graphics'],
    color: 'from-emerald-500/20 to-emerald-600/10',
    border: 'border-emerald-500/20',
    iconBg: 'bg-emerald-500/15',
    iconColor: 'text-emerald-400',
  },
]

export const portfolio = [
  {
    title: 'TechVault SaaS',
    category: 'Web Dev + SEO',
    description: 'Complete rebrand and digital transformation for a B2B SaaS platform.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    metrics: [
      { label: 'Organic Traffic', value: '+380%' },
      { label: 'Conversion Rate', value: '4.8%' },
      { label: 'Revenue Growth', value: '+$2.1M' },
    ],
    tags: ['SaaS', 'B2B', 'SEO', 'React'],
    color: 'from-brand-500/30',
  },
  {
    title: 'Luminary Cosmetics',
    category: 'Social Media + Ads',
    description: 'Scaled a D2C beauty brand from startup to 6-figure monthly revenue.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80',
    metrics: [
      { label: 'Instagram Growth', value: '0→85K' },
      { label: 'Ad ROAS', value: '6.2x' },
      { label: 'Monthly Revenue', value: '$180K' },
    ],
    tags: ['D2C', 'Beauty', 'Meta Ads', 'UGC'],
    color: 'from-pink-500/30',
  },
  {
    title: 'ProFit Gym Chain',
    category: 'Full Service',
    description: 'End-to-end digital presence for a regional gym chain across 12 locations.',
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=80',
    metrics: [
      { label: 'New Memberships', value: '+1,240' },
      { label: 'Website Traffic', value: '+520%' },
      { label: 'Local SEO Rank', value: '#1 in 8 Cities' },
    ],
    tags: ['Local SEO', 'Fitness', 'Multi-Location', 'Video'],
    color: 'from-accent-500/30',
  },
]

export const whyUs = [
  {
    icon: BarChart3,
    title: 'Data-Driven Strategy',
    description: 'Every decision backed by analytics. We track 50+ KPIs and optimize campaigns in real-time for maximum ROI.',
    stat: '3.8x avg ROI',
  },
  {
    icon: Users,
    title: 'Dedicated Team',
    description: 'A full squad assigned to your account — strategist, designer, developer, copywriter, and account manager.',
    stat: '5 specialists per client',
  },
  {
    icon: Award,
    title: 'Proven Track Record',
    description: 'Google Premier Partner, Meta Business Partner, and 40+ industry awards. Results speak for themselves.',
    stat: '40+ awards won',
  },
  {
    icon: Zap,
    title: 'Rapid Execution',
    description: 'No bureaucracy. Agile workflows mean we launch campaigns in days, not months. Speed is a competitive advantage.',
    stat: '72hr campaign launch',
  },
  {
    icon: Shield,
    title: 'Transparent Reporting',
    description: 'Real-time dashboards, weekly standups, and monthly deep-dives. You always know exactly where your money goes.',
    stat: '100% transparency',
  },
  {
    icon: TrendingUp,
    title: 'Scalable Growth',
    description: 'Systems built to scale. Whether you\'re at $10K or $10M, our strategies grow with your ambition.',
    stat: 'Unlimited scalability',
  },
]

export const pricing = [
  {
    name: 'Starter',
    price: '2,499',
    period: '/month',
    tagline: 'Perfect for growing businesses',
    features: [
      '1 Core Service',
      'Monthly Strategy Call',
      'Basic Analytics Dashboard',
      'Email Support',
      '2 Content Pieces/Month',
      'Quarterly Review',
    ],
    cta: 'Get Started',
    highlight: false,
    badge: null,
  },
  {
    name: 'Growth',
    price: '5,999',
    period: '/month',
    tagline: 'For brands ready to scale',
    features: [
      '3 Core Services',
      'Bi-Weekly Strategy Calls',
      'Advanced Analytics + Reports',
      'Priority Slack Support',
      '8 Content Pieces/Month',
      'A/B Testing Included',
      'Dedicated Account Manager',
    ],
    cta: 'Start Growing',
    highlight: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    tagline: 'Full-service for market leaders',
    features: [
      'All Services Included',
      'Weekly Strategy Sessions',
      'Custom Reporting Suite',
      '24/7 Priority Support',
      'Unlimited Content',
      'Dedicated Creative Team',
      'CMO Advisory Services',
    ],
    cta: 'Book a Call',
    highlight: false,
    badge: 'Best Value',
  },
]

export const process = [
  {
    step: '01',
    title: 'Discovery & Audit',
    description: 'Deep-dive into your brand, competitors, audience, and current digital footprint. We identify gaps and opportunities others miss.',
    duration: 'Week 1',
  },
  {
    step: '02',
    title: 'Strategy & Roadmap',
    description: 'Custom 90-day growth strategy with clear KPIs, channel mix, content pillars, and budget allocation tailored to your goals.',
    duration: 'Week 2',
  },
  {
    step: '03',
    title: 'Build & Launch',
    description: 'Rapid execution of all assets — website, campaigns, content, and creatives. We launch fast without sacrificing quality.',
    duration: 'Weeks 3-4',
  },
  {
    step: '04',
    title: 'Optimize & Scale',
    description: 'Continuous testing, optimization, and scaling. We double down on what works and ruthlessly cut what doesn\'t.',
    duration: 'Ongoing',
  },
]

export const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CEO, TechVault',
    avatar: 'SC',
    rating: 5,
    text: 'NexaFlow completely transformed our online presence. Our organic traffic went from 8K to 38K monthly visitors in just 6 months. The team is exceptional — proactive, data-driven, and genuinely invested in our growth.',
    color: 'from-brand-500 to-teal-500',
  },
  {
    name: 'Marcus Williams',
    role: 'Founder, Luminary Cosmetics',
    avatar: 'MW',
    rating: 5,
    text: 'We went from zero to $180K monthly revenue in under a year. Their Meta ads strategy and UGC content approach was a complete game-changer. I wish I\'d found them sooner.',
    color: 'from-pink-500 to-rose-500',
  },
  {
    name: 'Priya Patel',
    role: 'CMO, ProFit Gym Chain',
    avatar: 'PP',
    rating: 5,
    text: 'Managing digital marketing for 12 locations was a nightmare before NexaFlow. Now we have a unified strategy, consistent brand voice, and we rank #1 in local search across all our markets. Incredible.',
    color: 'from-accent-500 to-yellow-500',
  },
  {
    name: 'James Rodriguez',
    role: 'Director, NovaMed Health',
    avatar: 'JR',
    rating: 5,
    text: 'Healthcare marketing is complex and regulated. NexaFlow navigated all of it while delivering a 290% increase in qualified leads. Professional, strategic, and worth every penny.',
    color: 'from-violet-500 to-purple-500',
  },
]

export const stats = [
  { value: 250, suffix: '+', label: 'Clients Served', icon: Users },
  { value: 1200, suffix: '+', label: 'Projects Completed', icon: CheckCircle },
  { value: 3.8, suffix: 'x', label: 'Average ROI', icon: TrendingUp, decimals: 1 },
  { value: 98, suffix: '%', label: 'Client Retention', icon: Star },
]
