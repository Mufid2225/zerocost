import { useState, useEffect } from 'react';
import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '@components/Layout';
import { categories } from '@/data/categories';
import { allProviders } from '@/data/providers';

const iconMap: Record<string, string> = {
  all: 'apps',
  'free-tier': 'verified',
  'open-source': 'code',
  'deployment': 'cloud',
  'api': 'api',
  'models': 'psychology',
  'training': 'model_training',
  'tools': 'build',
};

const accentBgs: Record<string, string> = {
  all: 'bg-primary/10 text-primary',
  'free-tier': 'bg-success/10 text-success',
  'open-source': 'bg-[#f97316]/10 text-[#f97316]',
  deployment: 'bg-[#8b5cf6]/10 text-[#8b5cf6]',
  api: 'bg-[#06b6d4]/10 text-[#06b6d4]',
  models: 'bg-[#ec4899]/10 text-[#ec4899]',
  training: 'bg-[#f59e0b]/10 text-[#f59e0b]',
  tools: 'bg-[#10b981]/10 text-[#10b981]',
};

const Categories: NextPage = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const publishedCount = allProviders.filter((p) => p.status !== 'draft').length;

  return (
    <>
      <Head>
        <title>Categories — ZeroCost.ai</title>
        <meta
          name="description"
          content="Browse free AI providers by category."
        />
      </Head>

      <Layout activePage="categories">
        {/* Hero */}
        <section className="mb-12 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold text-on-surface mb-4">
            Browse by Category
          </h1>
          <p className="font-body text-lg text-on-surface-variant max-w-2xl">
            Find the right AI tools for your needs from our curated directory of specialized providers.
          </p>

          {/* Stats */}
          <div className="flex justify-center md:justify-start gap-8 mt-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-primary font-sans">{publishedCount}</p>
              <p className="text-sm text-on-surface-tertiary mt-1">Providers</p>
            </div>
            <div className="w-px bg-surface-border" />
            <div className="text-center">
              <p className="text-3xl font-bold text-primary font-sans">{categories.length - 1}</p>
              <p className="text-sm text-on-surface-tertiary mt-1">Categories</p>
            </div>
          </div>
        </section>

        {/* Category Grid */}
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {categories
            .filter((c) => c.id !== 'all')
            .map((cat) => {
              const count = allProviders.filter((p) =>
                p.tags.some((t) => t.toLowerCase() === cat.label.toLowerCase())
              ).length;

              return (
                <Link
                  key={cat.id}
                  href={`/?category=${cat.id}`}
                  className="glass-card rounded-2xl p-6 flex flex-col h-full relative group cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${accentBgs[cat.id] || accentBgs.tools}`}
                    >
                      <span className="material-symbols-outlined text-xl">
                        {iconMap[cat.id] || 'category'}
                      </span>
                    </div>
                    <span className="pill-badge px-3 py-1 rounded-full text-xs font-medium">
                      {count} Providers
                    </span>
                  </div>
                  <h3 className="font-sans text-lg font-semibold text-on-surface mb-3 group-hover:text-primary transition-colors">
                    {cat.label}
                  </h3>
                  <p className="font-body text-sm text-on-surface-variant flex-grow mb-5">
                    {cat.description}
                  </p>
                  <div className="mt-auto flex items-center text-primary text-sm font-semibold uppercase tracking-wider gap-2 group-hover:translate-x-1 transition-transform">
                    <span>Explore</span>
                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                  </div>
                </Link>
              );
            })}
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-8 md:p-12 border border-surface-border text-center">
          <h2 className="font-sans text-2xl font-bold text-on-surface mb-3">
            Can&apos;t find what you need?
          </h2>
          <p className="font-body text-on-surface-variant max-w-xl mx-auto mb-8">
            Explore all providers or suggest a new one to add to the directory.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Link href="/" className="btn-primary">
              View All Providers
            </Link>
          </div>
        </section>
      </Layout>
    </>
  );
};

export default Categories;