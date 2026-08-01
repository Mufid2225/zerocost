import { useState, useMemo, useEffect } from 'react';
import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Layout from '@components/Layout';
import ProviderCard from '@components/ProviderCard';
import { allProviders } from '@/data/providers';
import { categories } from '@/data/categories';
import { useDebounce } from '@/hooks';

const Home: NextPage = () => {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All Resources');
  const [mounted, setMounted] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  // Sync category from URL query
  useEffect(() => {
    if (router.isReady) {
      const q = router.query.category as string;
      if (q) {
        const matched = categories.find(
          (c) => c.id.toLowerCase() === q.toLowerCase()
        );
        if (matched) {
          setActiveCategory(matched.label === 'All' ? 'All Resources' : matched.label);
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
        activeCategory === 'All Resources' ||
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

  const publishedCount = allProviders.filter((p) => p.status !== 'draft').length;

  return (
    <>
      <Head>
        <title>ZeroCost.ai — Free AI Providers Directory</title>
        <meta name="description" content="Curated directory of free AI providers, APIs, and developer tools. Discover, compare, and integrate top-tier AI services with zero upfront cost." />
      </Head>

      <Layout activePage="explore">
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center mb-16 relative">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-b from-primary/8 to-transparent blur-[100px] -z-10 rounded-full"></div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 max-w-3xl leading-tight text-on-surface">
            Discover the best <span className="text-primary">free AI resources</span>
          </h1>
          <p className="font-body text-lg text-on-surface-variant max-w-2xl mb-10 leading-relaxed">
            A curated directory for developers and researchers. Access high-efficiency models,
            deployment tools, and multimodal APIs in one precision-engineered directory.
          </p>

          {/* Search Bar */}
          <div className="w-full max-w-2xl search-bar flex items-center px-6 py-4 mb-8 transition-all duration-300 shadow-soft">
            <span className="material-symbols-outlined text-on-surface-tertiary mr-4">search</span>
            <input
              className="bg-transparent border-none focus:ring-0 w-full text-on-surface placeholder-on-surface-tertiary outline-none"
              placeholder="Search providers, models, or capabilities..."
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <kbd className="hidden md:flex items-center gap-1 px-2 py-1 bg-surface-elevated rounded text-xs text-on-surface-tertiary ml-4 border border-surface-border">
              <span className="material-symbols-outlined text-xs">keyboard_command_key</span> K
            </kbd>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.label === 'All' ? 'All Resources' : cat.label)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all border ${
                  activeCategory === (cat.label === 'All' ? 'All Resources' : cat.label)
                    ? 'chip-active'
                    : 'bg-surface-elevated border-surface-border text-on-surface-variant hover:border-primary hover:text-primary'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Stats Strip */}
        <section className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-12">
          <div className="card-surface p-6 text-center rounded-2xl">
            <p className="text-3xl text-primary font-bold font-sans">{publishedCount}</p>
            <p className="text-sm text-on-surface-variant mt-1">Curated providers</p>
          </div>
          <div className="card-surface p-6 text-center rounded-2xl">
            <p className="text-3xl text-primary font-bold font-sans">{categories.length - 1}</p>
            <p className="text-sm text-on-surface-variant mt-1">Categories</p>
          </div>
          <div className="card-surface p-6 text-center rounded-2xl">
            <span className="material-symbols-outlined text-3xl text-success">verified</span>
            <p className="text-sm text-on-surface-variant mt-1">Hand-tested</p>
          </div>
        </section>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm text-on-surface-variant font-sans">
            {filtered.length} {filtered.length === 1 ? 'provider' : 'providers'} found
          </p>
        </div>

        {/* Provider Grid */}
        {filtered.length > 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filtered.map((p) => (
              <ProviderCard key={p.slug} {...p} />
            ))}
          </section>
        ) : (
          <div className="text-center py-16">
            <span className="material-symbols-outlined text-5xl text-on-surface-tertiary mb-4 block">search_off</span>
            <p className="text-on-surface-variant mb-2 font-sans">No providers found</p>
            <p className="text-sm text-on-surface-tertiary">Try a different search or category</p>
          </div>
        )}

        {/* CTA Section */}
        <section className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 md:p-12 border border-surface-border text-center relative overflow-hidden">
          <h2 className="font-sans text-2xl font-bold text-on-surface mb-3">Know a provider we should add?</h2>
          <p className="font-body text-on-surface-variant max-w-xl mx-auto mb-8">
            Every entry in this directory is hand-tested before it ships. Found a free AI tool worth
            sharing? Tell the curator and it could be added to the directory.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/categories" className="btn-primary">
              Browse Categories
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Suggest a Provider
            </a>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Home;