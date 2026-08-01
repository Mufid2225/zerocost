import Link from 'next/link';
import { type ReactNode } from 'react';
import ThemeToggle from './ThemeToggle';

type LayoutProps = {
  children: ReactNode;
  title?: string;
  description?: string;
  activePage?: 'explore' | 'categories' | 'saved';
  backLink?: string;
};

const navLinks = [
  { href: '/', label: 'Explore', id: 'explore' as const },
  { href: '/categories', label: 'Categories', id: 'categories' as const },
  { href: '/saved', label: 'Saved', id: 'saved' as const },
];

const bottomNav = [
  { href: '/', label: 'Explore', icon: 'explore', id: 'explore' as const },
  { href: '/categories', label: 'Categories', icon: 'category', id: 'categories' as const },
  { href: '/saved', label: 'Saved', icon: 'bookmark', id: 'saved' as const },
  { href: '#', label: 'Profile', icon: 'person', id: 'profile' as const },
];

export default function Layout({ children, title, description, activePage, backLink }: LayoutProps) {
  return (
    <>
      {/* Header — clean, fixed, blurred */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-surface-border">
        <div className="flex items-center justify-between px-margin-mobile md:px-margin-desktop h-16 w-full max-w-container-max mx-auto">
          {backLink ? (
            <>
              <div className="flex items-center gap-3">
                <Link
                  href={backLink}
                  className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined">arrow_back</span>
                  <span className="font-sans text-h3 font-semibold">Provider Details</span>
                </Link>
              </div>
              <ThemeToggle />
            </>
          ) : (
            <>
              {/* Logo */}
              <Link href="/" className="flex items-center gap-2.5 shrink-0 z-10">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-lg">bolt</span>
                </div>
                <span className="font-sans text-h3 font-bold text-on-surface tracking-tight hidden sm:block">
                  ZeroCost<span className="text-primary">.ai</span>
                </span>
              </Link>

              {/* Desktop Nav — center */}
              <nav className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2 gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.id}
                    href={link.href}
                    className={`text-body-sm font-medium transition-colors ${
                      activePage === link.id
                        ? 'text-primary font-semibold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Right actions */}
              <div className="flex items-center gap-2 shrink-0 z-10">
                <ThemeToggle />
                <Link
                  href="https://github.com/Mufid2225/zerocost"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1a1a2e] text-white text-body-sm font-semibold hover:bg-[#1a1a2e]/80 active:scale-[0.98] transition-all"
                >
                  <span className="material-symbols-outlined text-lg">code</span>
                  GitHub
                </Link>
                <button className="md:hidden text-on-surface-variant p-2 active:scale-95 transition-transform">
                  <span className="material-symbols-outlined">menu</span>
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-24 md:pb-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto min-h-screen">
        {children}
      </main>

      {/* Footer — clean and minimal */}
      <footer className="w-full border-t border-surface-border bg-surface-dim">
        <div className="flex flex-col md:flex-row justify-between items-center py-12 px-margin-mobile md:px-margin-desktop w-full max-w-container-max mx-auto">
          <div className="mb-8 md:mb-0">
            <span className="font-sans text-h3 font-bold text-on-surface">
              ZeroCost<span className="text-primary">.ai</span>
            </span>
            <p className="text-body-sm text-on-surface-tertiary mt-1">
              Free AI providers, curated for developers.
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-6">
            <span className="text-body-sm text-on-surface-tertiary">
              &copy; {new Date().getFullYear()} ZeroCost.ai
            </span>
            <div className="flex gap-6">
              {['Terms', 'Privacy', 'Contact'].map((item) => (
                <span
                  key={item}
                  className="text-body-sm text-on-surface-tertiary hover:text-on-surface transition-colors cursor-pointer"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Bottom Nav Mobile */}
      {!backLink && (
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center py-2 px-4 md:hidden bg-surface/90 backdrop-blur-lg border-t border-surface-border">
          {bottomNav.map((item) =>
            item.id === 'profile' ? (
              <div
                key={item.id}
                className="flex flex-col items-center justify-center text-on-surface-tertiary hover:text-on-surface transition-all p-2 rounded-lg active:scale-90 cursor-pointer"
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="text-label mt-0.5">{item.label}</span>
              </div>
            ) : (
              <Link
                key={item.id}
                href={item.href}
                className={`flex flex-col items-center justify-center transition-all active:scale-90 rounded-lg px-3 py-1 ${
                  activePage === item.id
                    ? 'text-primary'
                    : 'text-on-surface-tertiary hover:text-on-surface'
                }`}
              >
                <span className={`material-symbols-outlined ${activePage === item.id ? 'filled-icon' : ''}`}>
                  {item.icon}
                </span>
                <span className="text-label mt-0.5">{item.label}</span>
              </Link>
            )
          )}
        </nav>
      )}
    </>
  );
}