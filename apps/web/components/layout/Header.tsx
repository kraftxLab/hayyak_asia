'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/navigation';
import { LanguageSelector } from '@/components/ui/LanguageSelector';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';
import { useState, useEffect } from 'react';
import { clsx } from 'clsx';

export function Header() {
  const t = useTranslations('navigation');
  const tA11y = useTranslations('accessibility');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll detection for header color change
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // Check initial scroll position
    handleScroll();

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={clsx(
        'sticky top-0 z-40 w-full transition-all duration-300',
        isScrolled
          ? 'bg-white shadow-sm'
          : 'bg-doha-cream'
      )}
    >
      {/* Skip links for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:start-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-qatar-maroon focus:text-white focus:rounded-lg"
      >
        {tA11y('skipToContent')}
      </a>
      <a
        href="#main-navigation"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:start-40 focus:z-50 focus:px-4 focus:py-2 focus:bg-qatar-maroon focus:text-white focus:rounded-lg"
      >
        {tA11y('skipToNavigation')}
      </a>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo - LEFT SIDE */}
          <Link
            href="/"
            className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-qatar-maroon rounded-lg"
          >
            <Logo size="sm" textColor="default" />
          </Link>

          {/* Desktop Navigation - CENTER */}
          <nav
            id="main-navigation"
            className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2"
            aria-label="Main navigation"
          >
            <NavLink href="/events" isScrolled={isScrolled}>{t('events')}</NavLink>
            <NavLink href="/venues" isScrolled={isScrolled}>{t('venues')}</NavLink>
            <NavLink href="/tickets" isScrolled={isScrolled}>{t('tickets')}</NavLink>
            <NavLink href="/transport" isScrolled={isScrolled}>{t('transport')}</NavLink>
            <NavLink href="/culture" isScrolled={isScrolled}>{t('culture')}</NavLink>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            {/* Language selector with globe icon */}
            <div className="hidden sm:flex items-center gap-2 text-gray-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              <LanguageSelector variant="dropdown" />
            </div>

            {/* Accessibility button */}
            <Button
              variant="ghost"
              size="icon"
              aria-label={tA11y('highContrast')}
              className="hidden sm:flex text-gray-600 hover:text-qatar-maroon hover:bg-gray-100"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </Button>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-gray-600"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? tA11y('closeMenu') : tA11y('openMenu')}
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <nav
            id="mobile-menu"
            className="md:hidden py-4 border-t border-gray-200 bg-white animate-fade-in"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              <MobileNavLink href="/events" onClick={() => setIsMobileMenuOpen(false)} isScrolled={true}>
                <span className="text-lg me-3">📅</span>
                {t('events')}
              </MobileNavLink>
              <MobileNavLink href="/venues" onClick={() => setIsMobileMenuOpen(false)} isScrolled={true}>
                <span className="text-lg me-3">🏟️</span>
                {t('venues')}
              </MobileNavLink>
              <MobileNavLink href="/tickets" onClick={() => setIsMobileMenuOpen(false)} isScrolled={true}>
                <span className="text-lg me-3">🎫</span>
                {t('tickets')}
              </MobileNavLink>
              <MobileNavLink href="/transport" onClick={() => setIsMobileMenuOpen(false)} isScrolled={true}>
                <span className="text-lg me-3">🚇</span>
                {t('transport')}
              </MobileNavLink>
              <MobileNavLink href="/culture" onClick={() => setIsMobileMenuOpen(false)} isScrolled={true}>
                <span className="text-lg me-3">🌏</span>
                {t('culture')}
              </MobileNavLink>
              <MobileNavLink href="/emergency" onClick={() => setIsMobileMenuOpen(false)} isScrolled={true}>
                <span className="text-lg me-3">🚨</span>
                {t('emergency')}
              </MobileNavLink>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <LanguageSelector variant="minimal" />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

// Navigation link component - dark text on light background
function NavLink({ href, children, isScrolled }: { href: string; children: React.ReactNode; isScrolled: boolean }) {
  return (
    <Link
      href={href}
      className={clsx(
        'px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-300',
        'text-gray-700 hover:text-qatar-maroon',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-qatar-maroon'
      )}
    >
      {children}
    </Link>
  );
}

// Mobile navigation link with enhanced styling
function MobileNavLink({
  href,
  onClick,
  children,
  isScrolled,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
  isScrolled: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center px-4 py-3 text-base font-medium rounded-xl transition-all duration-200 text-gray-700 hover:bg-gray-100 hover:text-qatar-maroon focus:outline-none focus-visible:ring-2 focus-visible:ring-qatar-maroon"
    >
      {children}
    </Link>
  );
}
