import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Our Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full backdrop-blur-md border-b border-outline-variant transition-colors duration-200 ${
        isScrolled ? 'bg-surface/92' : 'bg-surface/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-[6px] whitespace-nowrap shrink-0"
        >
          <span className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-primary-container to-secondary-container flex items-center justify-center text-on-primary-container shadow-[0_0_20px_-4px_rgba(124,58,237,0.5)]">
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 19V5l14 14V5" />
            </svg>
          </span>
          <span className="font-headline font-bold text-[20px] leading-none tracking-tight text-on-surface">
            NEXORA <span className="text-primary">DIGITAL</span>
          </span>
        </a>

        {/* Zone 2: Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 font-body text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-180 ${
                  isActive
                    ? 'text-on-surface'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-primary-container to-electric-blue"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (+ Mobile menu toggle) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-[10px] bg-primary-container text-on-primary-container font-body text-[15px] font-semibold whitespace-nowrap shrink-0 hover:bg-electric-purple hover:-translate-y-0.5 shadow-[0_0_24px_-6px_rgba(124,58,237,0.6)] transition-[transform,background-color,box-shadow] duration-180 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            Let&apos;s Talk
          </button>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-surface-container-low border border-outline-variant text-on-surface hover:border-primary/60 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-outline-variant bg-surface-container-lowest/98 backdrop-blur-lg">
          <nav
            aria-label="Mobile Navigation"
            className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`px-3 py-3 rounded-[10px] text-[15px] font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-surface-container text-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="mt-2 w-full py-3 rounded-[10px] bg-primary-container text-on-primary-container text-[15px] font-semibold hover:bg-electric-purple transition-colors cursor-pointer"
            >
              Let&apos;s Talk
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
