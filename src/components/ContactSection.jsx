import { motion } from 'framer-motion';
import { FadeUp } from './animations';

export default function ContactSection({ company }) {
  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px opacity-20"
        style={{ background: 'linear-gradient(90deg, transparent, #f59e0b, transparent)' }}
      />

      <div className="max-w-4xl mx-auto text-center">
        <FadeUp>
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-semibold uppercase tracking-widest"
            style={{
              background: 'rgba(245,158,11,0.1)',
              border: '1px solid rgba(245,158,11,0.3)',
              color: '#fbbf24',
            }}
          >
            Get in Touch
          </div>
          <h2
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Syne, sans-serif', letterSpacing: '-0.02em' }}
          >
            Ready to{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #fb923c)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              transform
            </span>
            {' '}your org?
          </h2>
          <p className="text-lg text-slate-400 max-w-xl mx-auto mb-12 leading-relaxed">
            Our team is ready to show you a personalized demo, answer your questions, and help you get started.
          </p>
        </FadeUp>

        {/* Contact cards */}
        <FadeUp delay={0.15}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
            {[
              {
                icon: '✉️',
                label: 'Email Us',
                value: company.email,
                href: `mailto:${company.email}`,
                color: '#6366f1',
              },
              {
                icon: '🌐',
                label: 'Visit Website',
                value: 'tserver.co.in',
                href: company.website,
                color: '#10b981',
              },
            ].map((c) => (
              <motion.a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                className="glass rounded-2xl p-6 flex items-center gap-4 group text-left transition-all duration-300"
                style={{ border: `1px solid ${c.color}22` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: `${c.color}18`, border: `1px solid ${c.color}33` }}
                >
                  {c.icon}
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">{c.label}</div>
                  <div className="text-white font-medium group-hover:text-indigo-300 transition-colors">
                    {c.value}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </FadeUp>

        {/* CTA button */}
        <FadeUp delay={0.25}>
          <a
            href={`mailto:${company.email}`}
            className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl text-white font-semibold text-base transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #f59e0b, #fb923c)',
              boxShadow: '0 0 40px rgba(245,158,11,0.3)',
            }}
          >
            <span>Schedule a Demo</span>
            <span>→</span>
          </a>
        </FadeUp>
      </div>
    </section>
  );
}
