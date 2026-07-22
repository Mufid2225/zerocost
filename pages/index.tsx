import { useState, useMemo, useEffect } from 'react';
import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import ProviderCard from '@components/ProviderCard';
import { allProviders, categories } from '@/data/providers';

const Home: NextPage = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return allProviders.filter((p) => {
      const matchSearch =
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.tags.some((t) => t.toLowerCase().includes(term));
      const matchCategory =
        activeCategory === 'All' ||
        p.tags.some((t) => t.toLowerCase() === activeCategory.toLowerCase());
      return matchSearch && matchCategory;
    });
  }, [search, activeCategory]);

  // keyboard shortcut Cmd/Ctrl+K to focus search
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        const input = document.querySelector<HTMLInputElement>('input[type="text"]');
        input?.focus();
      }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <Head>
        <title>AI Providers Directory | Premium Discovery</title>
        <meta name="description" content="Curated directory of free AI providers, APIs, and developer tools." />
      </Head>

      <div className="bg-surface text-on-surface min-h-screen selection:bg-primary-container/40 selection:text-on-primary-container">
        {/* Header */}
        <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30 shadow-sm">
          <nav className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 active:scale-95 transition-transform">
              <div className="w-8 h-8 rounded-lg bg-primary-container/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary">memory</span>
              </div>
              <span className="font-h3 text-h3 text-primary tracking-tight">AI Providers</span>
            </Link>
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8 font-label text-label">
              <Link href="/" className="text-primary font-bold hover:text-primary transition-colors">
                Explore
              </Link>
              <span className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                Categories
              </span>
              <span className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                Saved
              </span>
              <span className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer">
                Submit AI
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors md:hidden">
                menu
              </button>
            </div>
          </nav>
        </header>

        {/* Hero */}
        <section className="pt-32 pb-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="flex flex-col items-center text-center relative">
            {/* Blue glow */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] -z-10 rounded-full" />
            <h1 className="font-h1-mobile md:text-display-lg font-bold mb-6 max-w-3xl leading-tight text-white">
              Discover the best <span className="text-primary">free AI resources</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-10">
              A curated intelligence hub for developers and researchers. Access high-efficiency models,
              deployment tools, and multimodal APIs in one precision-engineered directory.
            </p>

            {/* Search Bar */}
            <div className="search-glow w-full max-w-2xl bg-surface-container-low border border-outline-variant/30 rounded-full flex items-center px-6 py-4 mb-8 transition-all duration-300">
              <span className="material-symbols-outlined text-outline mr-4">search</span>
              <input
                className="bg-transparent border-none focus:ring-0 w-full text-body text-white placeholder-outline-variant outline-none"
                placeholder="Search providers, models, or capabilities..."
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <kbd className="hidden md:flex items-center gap-1 px-2 py-1 bg-surface-variant rounded text-[10px] text-outline ml-4">
                <span className="material-symbols-outlined text-xs">keyboard_command_key</span> K
              </kbd>
            </div>

            {/* Filter Chips */}
            <div className="flex flex-wrap justify-center gap-3">
              {categories.slice(0, 6).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full font-label-sm text-label-sm transition-all ${
                    activeCategory === cat
                      ? 'chip-active border border-primary/30'
                      : 'bg-surface-container border border-outline-variant/30 text-on-surface-variant hover:border-primary hover:text-primary'
                  }`}
                >
                  {cat === 'All' ? 'All Resources' : cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          {/* Results */}
          <div className="flex items-center justify-between mb-8">
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {filtered.length} {filtered.length === 1 ? 'provider' : 'providers'} found
            </p>
          </div>

          {/* Provider Grid */}
          {filtered.length > 0 ? (
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {filtered.map((p) => (
                <ProviderCard key={p.slug} {...p} />
              ))}
            </section>
          ) : (
            <div className="text-center py-2xl">
              <span className="material-symbols-outlined text-5xl text-on-surface-variant mb-md block">search_off</span>
              <p className="font-body text-body text-on-surface-variant mb-sm">No providers found</p>
              <p className="font-body-sm text-sm text-on-surface-variant/60">Try a different search or category</p>
            </div>
          )}

          {/* Newsletter / CTA */}
          <section className="mt-unit-xl bg-surface-container-low rounded-2xl p-8 md:p-12 border border-outline-variant/10 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent" />
            <h2 className="font-h3 text-h3 text-white mb-4 relative z-10">Stay ahead of the curve</h2>
            <p className="font-body text-body text-on-surface-variant mb-8 relative z-10">
              Get weekly updates on the latest free AI models and API releases.
            </p>
            <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto relative z-10">
              <input
                className="flex-grow bg-surface border border-outline-variant/50 rounded-lg px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none text-body"
                placeholder="you@company.com"
                type="email"
              />
              <button className="bg-primary text-on-primary font-bold px-6 py-3 rounded-lg hover:brightness-110 active:scale-95 transition-all">
                Join Pulse
              </button>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="w-full border-t border-outline-variant/10 bg-surface-container-lowest">
          <div className="flex flex-col md:flex-row justify-between items-center py-unit-xl px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto gap-8">
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary opacity-70">memory</span>
                <span className="font-h3 text-h3 text-primary opacity-70">AI Providers</span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                &copy; {new Date().getFullYear()} AI Providers Directory. All rights reserved.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-8">
              <span className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Terms</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Privacy</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer">Contact</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors cursor-pointer">GitHub</span>
            </div>
          </div>
        </footer>

        {/* Bottom Nav Mobile */}
        <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center py-2 px-4 md:hidden bg-surface-container/90 backdrop-blur-lg border-t border-outline-variant/20 z-50 rounded-t-xl">
          <div className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1 active:scale-90 transition-all cursor-pointer">
            <span className="material-symbols-outlined">explore</span>
            <span className="font-label-sm text-label-sm">Explore</span>
          </div>
          <div className="flex flex-col items-center justify-center text-on-surface-variant active:scale-90 transition-all cursor-pointer">
            <span className="material-symbols-outlined">category</span>
            <span className="font-label-sm text-label-sm">Categories</span>
          </div>
          <div className="flex flex-col items-center justify-center text-on-surface-variant active:scale-90 transition-all cursor-pointer">
            <span className="material-symbols-outlined">bookmark</span>
            <span className="font-label-sm text-label-sm">Saved</span>
          </div>
          <div className="flex flex-col items-center justify-center text-on-surface-variant active:scale-90 transition-all cursor-pointer">
            <span className="material-symbols-outlined">person</span>
            <span className="font-label-sm text-label-sm">Profile</span>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Home;
