import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import './TrustBar.css';

interface SectorMeta {
  icon: string;
  color: string;
}

const ROW_ONE_META: SectorMeta[] = [
  { icon: 'pi-building-columns', color: '#4f46e5' },
  { icon: 'pi-graduation-cap', color: '#d97706' },
  { icon: 'pi-globe', color: '#059669' },
  { icon: 'pi-wallet', color: '#059669' },
  { icon: 'pi-users', color: '#7c3aed' },
  { icon: 'pi-briefcase', color: '#0284c7' },
  { icon: 'pi-verified', color: '#db2777' },
];

const ROW_TWO_META: SectorMeta[] = [
  { icon: 'pi-box', color: '#4f46e5' },
  { icon: 'pi-shield', color: '#7c3aed' },
  { icon: 'pi-check-circle', color: '#059669' },
  { icon: 'pi-map-marker', color: '#0284c7' },
  { icon: 'pi-star', color: '#d97706' },
  { icon: 'pi-building', color: '#6366f1' },
  { icon: 'pi-chart-line', color: '#e11d48' },
];

interface SectorItem {
  name: string;
  icon: string;
  color: string;
}

interface MarqueeRowProps {
  items: SectorItem[];
  reverse?: boolean;
  duration?: number;
}

function MarqueeRow({ items, reverse = false, duration = 34 }: MarqueeRowProps) {
  return (
    <div className="relative flex overflow-hidden py-1.5">
      <motion.div
        className="flex gap-4 shrink-0 pr-4"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        {[...items, ...items].map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="trustbar-pill pl-2 pr-5 py-2 rounded-full flex items-center gap-3 shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div
              className="trustbar-icon-badge w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-xs"
              style={{ color: item.color }}
            >
              <i className={`pi ${item.icon} text-xs`} />
            </div>
            <span
              className="text-xs sm:text-sm font-semibold whitespace-nowrap"
              style={{ color: 'var(--ink)' }}
            >
              {item.name}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function TrustBar() {
  const { t } = useTranslation();
  const rowOneLabels = t('trustBar.rowOne', { returnObjects: true }) as string[];
  const rowTwoLabels = t('trustBar.rowTwo', { returnObjects: true }) as string[];

  const rowOne: SectorItem[] = ROW_ONE_META.map((m, idx) => ({
    ...m,
    name: rowOneLabels[idx] ?? '',
  }));
  const rowTwo: SectorItem[] = ROW_TWO_META.map((m, idx) => ({
    ...m,
    name: rowTwoLabels[idx] ?? '',
  }));

  return (
    <section
      className="relative py-12 border-y overflow-hidden"
      style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}
    >
      <div className="max-w-6xl mx-auto px-6 mb-6 text-center">
        <p
          className="font-mono-tag text-[11px] font-semibold uppercase tracking-[0.2em]"
          style={{ color: 'var(--ink-secondary)' }}
        >
          {t('trustBar.heading')}
        </p>
      </div>

      <div className="relative">
        <div className="trustbar-fade-left pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-36 z-10" />
        <div className="trustbar-fade-right pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-36 z-10" />

        <div className="space-y-2.5">
          <MarqueeRow items={rowOne} duration={34} />
          <MarqueeRow items={rowTwo} reverse duration={38} />
        </div>
      </div>
    </section>
  );
}
