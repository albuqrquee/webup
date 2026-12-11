import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { LOGO_IMAGE_PATH, WHATSAPP_URL } from '../data/siteContent';

const NAV_LINKS = [
  { label: 'Incluído', href: '#incluido' },
  { label: 'Nichos', href: '#nichos' },
  { label: 'Comparativo', href: '#comparativo' },
  { label: 'Como funciona', href: '#como-funciona' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md text-[#0B2447] border-b border-slate-200/80 shadow-sm'
          : 'bg-[#0B2447]/35 backdrop-blur-sm text-white border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#topo"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] rounded-lg py-1"
        >
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-black/5">
            {!logoError ? (
              <img
                src={LOGO_IMAGE_PATH}
                alt="Logo WebUp Sites"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <svg
                viewBox="0 0 36 36"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path
                  d="M18 7l9 9-2.8 2.8L20 14.6V23h-4v-8.4l-4.2 4.2L9 16l9-9z"
                  fill="#1E63D0"
                />
                <rect x="8" y="25" width="5" height="3.5" rx="1" fill="#1E63D0" />
                <rect x="15.5" y="25" width="5" height="3.5" rx="1" fill="#2563EB" />
                <rect x="23" y="25" width="5" height="3.5" rx="1" fill="#14B8A6" />
              </svg>
            )}
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">
            WebUp Sites
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 underline-offset-4 hover:underline ${
                scrolled
                  ? 'text-slate-600 hover:text-[#0B2447]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold text-white webup-gradient-btn whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] focus-visible:ring-offset-2"
          >
            Quero meu site
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className={`inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6] ${
              scrolled
                ? 'text-[#0B2447] hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-4 py-4 ${
            scrolled
              ? 'bg-white border-slate-200 text-[#0B2447]'
              : 'bg-[#0B2447] border-white/10 text-white'
          }`}
        >
          <nav className="flex flex-col gap-1" aria-label="Menu móvel">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                  scrolled ? 'hover:bg-slate-100' : 'hover:bg-white/10'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-base font-semibold text-white webup-gradient-btn"
            >
              Quero meu site
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
