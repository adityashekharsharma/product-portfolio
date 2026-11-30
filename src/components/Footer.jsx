export default function Footer({ company, products }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-black text-white pt-20 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Top Row: Bold AfterNow-style CTA + Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b border-white/10">
          <div className="md:col-span-6">
            <h3
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight"
              style={{ letterSpacing: '-0.03em' }}
            >
              Let&apos;s explore
              <br />
              what&apos;s next.
            </h3>
            <button
              onClick={() => scrollTo('contact')}
              className="font-mono-tag inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white text-black text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>Let&apos;s Collaborate</span>
              <i className="pi pi-play text-[10px]" />
            </button>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono-tag text-[11px] uppercase tracking-widest text-neutral-500 mb-4">
              Products
            </h4>
            <ul className="space-y-2.5">
              {products.map((p) => (
                <li key={p.id}>
                  {p.link && p.link !== '#' ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-neutral-300 hover:text-white transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{p.name}</span>
                      <i className="pi pi-arrow-up-right text-[10px] text-neutral-500" />
                    </a>
                  ) : (
                    <span className="text-sm text-neutral-600">{p.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono-tag text-[11px] uppercase tracking-widest text-neutral-500 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Products', id: 'products' },
                { label: 'How it Works', id: 'how-it-works' },
                { label: 'Why CoreSuite', id: 'about' },
                { label: 'Contact', id: 'contact' },
              ].map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollTo(l.id)}
                    className="text-sm text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Row: Mono Legal + Giant Wordmark (AfterNow signature) */}
        <div className="pt-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono-tag uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              All Enterprise Systems Operational
            </div>
            <p className="font-mono-tag text-[11px] uppercase tracking-wider text-neutral-500">
              © {new Date().getFullYear()} {company.name}. All rights reserved.
            </p>
          </div>

          <div
            className="text-4xl sm:text-6xl font-bold tracking-tighter text-white select-none"
            style={{ fontFamily: 'Syne, sans-serif' }}
          >
            CORESUITE<span className="text-indigo-500">.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
