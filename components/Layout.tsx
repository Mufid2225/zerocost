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
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30 shadow-sm">
        <div className="flex items-center justify-between px-margin-mobile md:px-margin-desktop h-20 w-full max-w-container-max mx-auto relative">
          {backLink ? (
            <>
              <div className="flex items-center gap-3">
                <Link href={backLink} className="active:scale-95 transition-transform text-primary">
                  <span className="material-symbols-outlined">arrow_back</span>
                </Link>
                <span className="font-h3 text-h3 text-primary">Provider Details</span>
              </div>
              <ThemeToggle />
            </>
          ) : (
            <>
              {/* Logo - left */}
              <Link href="/" className="flex items-center gap-3 active:scale-95 transition-transform shrink-0 z-10">
                <div className="w-10 h-10 rounded-lg bg-primary-container/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-xl">memory</span>
                </div>
                <span className="font-h3 text-h3 text-primary tracking-tight">AI Providers</span>
              </Link>
              {/* Nav - dead center */}
              <nav className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2 gap-10 font-body text-body">
                {navLinks.map((link) => (
                  <Link
                    key={link.id}
                    href={link.href}
                    className={`transition-colors ${
                      activePage === link.id
                        ? 'text-primary font-bold'
                        : 'text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              {/* Right: ThemeToggle + Mobile Menu */}
              <div className="flex items-center gap-1 shrink-0 z-10">
                <ThemeToggle />
                <button className="md:hidden text-on-surface-variant p-1 active:scale-95 transition-transform">
                  <span className="material-symbols-outlined">menu</span>
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-24 md:pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        {children}
      </main>

      {/* Footer */}
      <footer className="w-full bg-surface-container-lowest border-t border-outline-variant/10 mt-12 pb-24 md:pb-0">
        <div className="flex flex-col md:flex-row justify-between items-center py-unit-xl px-margin-mobile md:px-margin-desktop w-full max-w-container-max mx-auto">
          <div className="mb-unit-lg md:mb-0 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary opacity-70">memory</span>
            <span className="font-h3 text-h3 text-primary opacity-70">AI Providers</span>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-md">
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              &copy; {new Date().getFullYear()} AI Providers Directory. All rights reserved.
            </span>
            <div className="flex gap-lg">
              <span className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Terms</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Privacy</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Contact</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer">GitHub</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Bottom Nav Mobile */}
      {!backLink && (
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center py-2 px-4 md:hidden bg-surface-container/90 backdrop-blur-lg border-t border-outline-variant/20 rounded-t-xl">
          {bottomNav.map((item) =>
            item.id === 'profile' ? (
              <div
                key={item.id}
                className="flex flex-col items-center justify-center text-on-surface-variant hover:bg-surface-variant/50 transition-all p-2 rounded-lg active:scale-90 cursor-pointer"
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="font-label-sm text-label-sm">{item.label}</span>
              </div>
            ) : (
              <Link
                key={item.id}
                href={item.href}
                className={`flex flex-col items-center justify-center transition-all active:scale-90 ${
                  activePage === item.id
                    ? 'bg-primary-container text-on-primary-container rounded-full px-4 py-1'
                    : 'text-on-surface-variant hover:bg-surface-variant/50 p-2 rounded-lg'
                }`}
              >
                <span className={`material-symbols-outlined ${activePage === item.id && item.id === 'saved' ? 'filled-icon' : ''}`}>
                  {item.icon}
                </span>
                <span className="font-label-sm text-label-sm">{item.label}</span>
              </Link>
            )
          )}
        </nav>
      )}
    </>
  );
}
