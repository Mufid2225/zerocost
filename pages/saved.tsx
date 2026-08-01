import { useState, useEffect } from 'react';
import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '@components/Layout';
import ProviderCard from '@components/ProviderCard';
import { useBookmarks } from '@/hooks';
import { allProviders } from '@/data/providers';

const Saved: NextPage = () => {
  const { bookmarks } = useBookmarks();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const savedProviders = allProviders.filter((p) => bookmarks.includes(p.slug));

  return (
    <>
      <Head>
        <title>Saved Providers — ZeroCost.ai</title>
        <meta name="description" content="Your saved free AI providers." />
      </Head>

      <Layout activePage="saved">
        {/* Header */}
        <section className="mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-on-surface mb-4 leading-tight">
            Your Saved Providers
          </h1>
          <p className="font-body text-lg text-on-surface-variant max-w-2xl">
            {savedProviders.length > 0
              ? `${savedProviders.length} ${savedProviders.length === 1 ? 'provider' : 'providers'} bookmarked for quick access.`
              : 'Bookmark providers you use regularly and they will appear here.'}
          </p>
        </section>

        {/* Grid or Empty State */}
        {savedProviders.length > 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProviders.map((p) => (
              <ProviderCard key={p.slug} {...p} />
            ))}
          </section>
        ) : (
          <section className="p-12 border-2 border-dashed border-surface-border rounded-2xl flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 mb-4 flex items-center justify-center text-on-surface-tertiary/40">
              <span className="material-symbols-outlined !text-[64px]">bookmark</span>
            </div>
            <h2 className="text-xl font-semibold text-on-surface mb-2 font-sans">No saved providers yet</h2>
            <p className="text-sm text-on-surface-variant max-w-xs mb-6">
              Browse the directory and save providers you want to revisit
            </p>
            <Link href="/" className="btn-primary">
              Explore Providers
            </Link>
          </section>
        )}
      </Layout>
    </>
  );
};

export default Saved;