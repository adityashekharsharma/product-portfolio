export default function Footer({ company, products }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer
      className="relative border-t py-16 px-6"
      style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(0,0,0,0.3)' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm" style={{ fontFamily: 'Syne, sans-serif' }}>T</span>
              </div>
              <span className="text-white font-semibold text-lg" style={{ fontFamily: 'Syne, sans-serif' }}>
                TServer<span className="text-indigo-400">.</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-4">
              {company.description}
            </p>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span className="w-2 h-2 rounded-full bg-green-400" />
              All systems operational
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Products</h4>
            <ul className="space-y-2">
              {products.map((p) => (
                <li key={p.id}>
                  {p.link && p.link !== '#' ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-1.5"
                    >
                      <span style={{ color: p.color }}>·</span> {p.shortName}
                    </a>
                  ) : (
                    <span className="text-slate-600 text-sm flex items-center gap-1.5">
                      <span>·</span> {p.shortName}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Products', id: 'products' },
                { label: 'About Us', id: 'about' },
                { label: 'Contact', id: 'contact' },
              ].map((l) => (
                <li key={l.label}>
                  <button
                    onClick={() => scrollTo(l.id)}
                    className="text-slate-400 hover:text-white text-sm transition-colors duration-200"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-white text-sm transition-colors duration-200"
                >
                  Official Website ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <span>© {new Date().getFullYear()} TServer Solutions. All rights reserved.</span>
          <span>Built with React · TailwindCSS · Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
