import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

const links = [
  { label: 'Product', href: '#features' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Templates', href: '#diagram-types' },
  { label: 'Pricing', href: '#pricing' },
];

export function Navbar({ variant = 'default' }: { variant?: 'default' | 'cinematic' }) {
  const [scrolled, setScrolled] = useState(false);
  const [overDarkHero, setOverDarkHero] = useState(variant === 'cinematic');
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const cinematic = variant === 'cinematic';
  const dark = cinematic && overDarkHero;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (!cinematic) return;
      const hero = document.getElementById('landing-hero');
      setOverDarkHero(hero ? hero.getBoundingClientRect().bottom > 72 : false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [cinematic]);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  return (
    <header
      className={cn(
        'z-50 w-full border-b transition-colors duration-300',
        cinematic ? 'fixed inset-x-0 top-0' : 'sticky top-0',
        dark
          ? scrolled
            ? 'border-white/10 bg-[#05070d]/75 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
          : scrolled
            ? 'border-slate-200/80 bg-white/80 backdrop-blur-md'
            : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center" aria-label="UMLForge home">
          <Logo variant={dark ? 'light' : 'default'} />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={cn(
                'whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors',
                dark
                  ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                  : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900',
              )}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className={cn(
              'whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors',
              dark
                ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900',
            )}
          >
            GitHub
          </a>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/app">
            <Button
              variant={dark ? 'ghost-light' : 'ghost'}
              size="sm"
            >
              Login
            </Button>
          </Link>
          <Link to="/app">
            <Button
              size="sm"
              variant={dark ? 'light' : 'primary'}
            >
              Get Started
            </Button>
          </Link>
        </div>

        <button
          className={cn(
            'rounded-md p-2 transition-colors lg:hidden',
            dark ? 'text-slate-200 hover:bg-white/10' : 'text-slate-600 hover:bg-slate-100',
          )}
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className={cn(
            'border-t px-4 pb-4 pt-2 lg:hidden',
            dark ? 'border-white/10 bg-[#070b14]/95 backdrop-blur-xl' : 'border-slate-200 bg-white',
          )}
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'block rounded-md px-3 py-2.5 text-sm font-medium',
                dark ? 'text-slate-200 hover:bg-white/10' : 'text-slate-700 hover:bg-slate-100',
              )}
            >
              {l.label}
            </a>
          ))}
          <div
            className={cn(
              'mt-2 flex gap-2 border-t pt-3',
              dark ? 'border-white/10' : 'border-slate-100',
            )}
          >
            <Link to="/app" className="flex-1">
              <Button variant={dark ? 'glass' : 'outline'} className="w-full">
                Login
              </Button>
            </Link>
            <Link to="/app" className="flex-1">
              <Button variant={dark ? 'light' : 'primary'} className="w-full">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
