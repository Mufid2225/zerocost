import { useMemo } from 'react';
import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '@components/Layout';
import { allProviders } from '@/data/providers';
import { categories } from '@/data/categories';

const CategoriesPage: NextPage = () => {
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    categories.forEach((cat) => {
      counts[cat.id] = allProviders.filter((p) =>
        p.tags.some((t) => cat.filter(t))
      ).length;
    });
    return counts;
  }, []);

  return (
    <>
      <Head>
        <title>Categories - AI Providers Directory</title>
        <meta name="description" content="Browse AI providers by category" />
      </Head>

      <div className="bg-surface text-on-surface min-h-screen selection:bg-primary-container/40 selection:text-on-primary-container">
        <Layout activePage="categories">
          {/* Hero */}
          <section className="mb-unit-xl text-center md:text-left">
            <h1 className="font-h1-mobile md:text-display-lg text-display-lg-mobile text-on-background mb-unit-sm">
              Browse by Category
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Find the right AI tools for your needs from our curated directory of specialized providers.
            </p>
          </section>

          {/* Category Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-gutter">
            {categories.filter((c) => c.id !== 'all').map((cat) => (
              <Link
                key={cat.id}
                href={`/?category=${cat.id}`}
                className="glass-card rounded-xl p-unit-lg flex flex-col h-full relative group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-unit-lg">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform ${cat.color}`}>
                    <span className="material-symbols-outlined text-[32px]">{cat.icon}</span>
                  </div>
                  <span className="pill-badge px-3 py-1 rounded-full text-label-sm font-label-sm">
                    {categoryCounts[cat.id] || 0} Providers
                  </span>
                </div>
                <h3 className="font-h3 text-h3 text-on-surface mb-unit-sm">{cat.label}</h3>
                <p className="font-body text-body text-on-surface-variant flex-grow">{cat.description}</p>
                <div className="mt-unit-lg flex items-center text-primary font-label-sm uppercase tracking-wider gap-unit-xs group-hover:translate-x-1 transition-transform">
                  <span>Explore</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </div>
              </Link>
            ))}
          </div>
        </Layout>
      </div>
    </>
  );
};

export default CategoriesPage;
