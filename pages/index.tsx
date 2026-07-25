import { useState, useMemo, useEffect, useCallback } from 'react';
import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Layout from '@components/Layout';
import ProviderCard from '@components/ProviderCard';
import { allProviders, categories } from '@/data/providers';

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}

const Home: NextPage = () => {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [mounted, setMounted] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  // Sync category from URL query
  useEffect(() => {
    if (router.isReady) {
      const q = router.query.category as string;
      if (q) {
        const matched = categories.find(
          (c) => c.toLowerCase() === q.toLowerCase()
        );
        if (matched) {
          setActiveCategory(matched);
        }
      }
    }
  }, [router.isReady, router.query.category]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filtered = useMemo(() => {
    const term = debouncedSearch.toLowerCase();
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
  }, [debouncedSearch, activeCategory]);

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
        <Layout activePage="explore">
          {/* Hero */}
          <section className="mb-16 text-center relative">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] -z-10 rounded-full" />
            <h1 className="font-h1-mobile md:text-display-lg font-bold mb-6 max-w-3xl mx-auto leading-tight text-on-surface">
              Discover the best <span className="text-primary">free AI resources</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
              A curated intelligence hub for developers and researchers. Access high-efficiency models,
              deployment tools, and multimodal APIs in one precision-engineered directory.
            </p>

            {/* Search Bar */}
            <div className="search-glow w-full max-w-2xl mx-auto bg-surface-container-low border border-outline-variant/30 rounded-full flex items-center px-6 py-4 mb-8 transition-all duration-300">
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
          </section>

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
        </Layout>
      </div>
    </>
  );
};

export default Home;
