import { motion } from 'framer-motion';
import { FadeUp, AnimatedCounter } from './animations';

const whys = [
  {
    icon: '🏛️',
    title: 'Built for Bharat',
    description: 'Designed from the ground up for Indian government and enterprise compliance — GST, TDS, GFR, NIC standards, and more.',
    color: '#6366f1',
  },
  {
    icon: '⚡',
    title: 'Blazing Performance',
    description: 'High-availability infrastructure with 99.9% uptime SLA, capable of handling thousands of concurrent users.',
    color: '#10b981',
  },
  {
    icon: '🔐',
    title: 'Security First',
    description: 'Role-based access, multi-factor authentication, end-to-end encryption, and comprehensive audit trails.',
    color: '#f59e0b',
  },
  {
    icon: '🔗',
    title: 'Deeply Integrated',
    description: 'All products share a unified data layer — Finance talks to HRMS talks to Procurement, without silos.',
    color: '#c084fc',
  },
  {
    icon: '📊',
    title: 'Actionable Insights',
    description: 'Real-time dashboards and AI-assisted reports that help leadership make faster, smarter decisions.',
    color: '#38bdf8',
  },
  {
    icon: '🤝',
    title: 'Dedicated Support',
    description: 'On-ground implementation, training, and 24/7 support — not just software, but a true technology partner.',
    color: '#fb923c',
  },
];

const bigStats = [
  { value: '100+', label: 'Organizations', sub: 'trusting our platform' },
  { value: '50K+', label: 'Active Users', sub: 'across deployments' },
  { value: '10+', label: 'Years', sub: 'of enterprise experience' },
  { value: '99.9%', label: 'Uptime', sub: 'guaranteed SLA' },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden">
      {/* BG accent */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px opacity-20"
        style={{ background: 'linear-gradient(90deg, transparent, #6366f1, transparent)' }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <FadeUp>
          <div className="text-center mb-20">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-semibold uppercase tracking-widest"
              style={{
                background: 'rgba(16,185,129,0.1)',
                border: '1px solid rgba(16,185,129,0.3)',
                color: '#34d399',
              }}
            >
              Why TServer
            </div>
            <h2
              className="text-4xl md:text-6xl font-bold text-white mb-5"
              style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '-0.02em' }}
            >
              The enterprise partner
              <br />
              <span className="grad-text-green">you can rely on</span>
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              We don't just build software — we build long-term technology partnerships with organizations that need to get things right the first time.
            </p>
          </div>
        </FadeUp>

        {/* Big stats */}
        <FadeUp delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            {bigStats.map((s) => (
              <div
                key={s.label}
                className="glass rounded-3xl p-6 text-center hover:scale-105 transition-transform duration-300"
              >
                <div
                  className="text-4xl font-bold grad-text mb-1"
                  style={{ fontFamily: 'Syne, sans-serif' }}
                >
                  <AnimatedCounter value={s.value} />
                </div>
                <div className="text-white font-semibold text-sm mb-0.5">{s.label}</div>
                <div className="text-slate-500 text-xs">{s.sub}</div>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Why cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {whys.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 group cursor-default"
              style={{ border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                style={{
                  background: `${item.color}18`,
                  border: `1px solid ${item.color}33`,
                }}
              >
                {item.icon}
              </div>
              <h3
                className="text-lg font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors"
                style={{ fontFamily: 'Syne, sans-serif' }}
              >
                {item.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
