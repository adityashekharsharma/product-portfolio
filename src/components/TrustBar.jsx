import { motion } from 'framer-motion';

const sectors = [
  { name: 'National Highway Authorities', icon: 'pi-directions' },
  { name: 'State Public Sector Units', icon: 'pi-building' },
  { name: 'Urban Local Bodies', icon: 'pi-map-marker' },
  { name: 'Infrastructure Boards', icon: 'pi-sitemap' },
  { name: 'Enterprise Finance Teams', icon: 'pi-chart-line' },
  { name: 'Autonomous Institutions', icon: 'pi-verified' },
];

export default function TrustBar() {
  return (
    <section
      className="relative py-10 border-y overflow-hidden"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
    >
      <div className="max-w-6xl mx-auto px-6 mb-5 text-center">
        <p
          className="font-mono-tag text-[11px] font-medium uppercase tracking-[0.2em]"
          style={{ color: 'var(--ink-muted)' }}
        >
          Trusted across government bodies, PSUs &amp; large enterprises
        </p>
      </div>

      <div className="relative flex overflow-hidden">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
          style={{ background: 'linear-gradient(90deg, var(--bg), transparent)' }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
          style={{ background: 'linear-gradient(270deg, var(--bg), transparent)' }}
        />

        <motion.div
          className="flex gap-4 shrink-0 pr-4"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          {[...sectors, ...sectors].map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="px-5 py-2.5 rounded-full flex items-center gap-2.5 shrink-0"
              style={{
                backgroundColor: 'var(--surface)',
                border: '1px solid var(--border)',
              }}
            >
              <i className={`pi ${item.icon} text-xs`} style={{ color: 'var(--ink-secondary)' }} />
              <span
                className="text-xs font-semibold whitespace-nowrap"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {item.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
