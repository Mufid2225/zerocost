import { useState, useEffect, useMemo } from 'react';
import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Layout from '@components/Layout';
import { allProviders, providerBySlug, type Provider } from '@/data/providers';
import { iconMap, accentBgs } from '@/data/iconMap';
import { useBookmarks } from '@/hooks';
import { useToast } from '@/components/ToastProvider';

const pricingLabel: Record<string, string> = {
  free: 'Free',
  freemium: 'Freemium',
  paid: 'Paid',
};

const pricingColor: Record<string, string> = {
  free: 'bg-success/10 text-success border-success/20',
  freemium: 'bg-warning/10 text-warning border-warning/20',
  paid: 'bg-error/10 text-error border-error/20',
};

const ProviderDetail: NextPage = () => {
  const router = useRouter();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { toast } = useToast();

  const [provider, setProvider] = useState<Provider | null>(null);
  const [mounted, setMounted] = useState(false);
  const [relatedProviders, setRelatedProviders] = useState<Provider[]>([]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (router.isReady && router.query.slug) {
      const found = providerBySlug(router.query.slug as string);
      if (found) {
        setProvider(found);
        const related = allProviders.filter((p) =>
          found.relatedSlugs?.includes(p.slug)
        );
        setRelatedProviders(related);
      }
    }
  }, [router.isReady, router.query.slug]);

  if (!mounted || !provider) return null;

  const { slug, name, description, longDescription, website, docsUrl, tags, stats, freeTier, codeExample, features, pricing, rateLimit } = provider;
  const bookmarked = isBookmarked(slug);

  return (
    <>
      <Head>
        <title>{name} — ZeroCost.ai</title>
        <meta name="description" content={description} />
      </Head>

      <Layout backLink="/" activePage="explore">
        {/* Header */}
        <section className="mb-12">
          <div className="flex items-center gap-6 mb-8">
            <Link
              href="/"
              className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined">arrow_back</span>
              <span className="text-sm font-medium">Back to Explore</span>
            </Link>
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center transition-transform hover:scale-110 ${accentBgs[slug] || 'bg-primary/10 text-primary'}`}
            >
              <span className="material-symbols-outlined text-3xl">{iconMap[slug] || 'category'}</span>
            </div>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap mb-2">
                <h1 className="font-sans text-h1 font-bold text-on-surface">{name}</h1>
                {pricing && (
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider border ${pricingColor[pricing] || pricingColor.free}`}
                  >
                    {pricingLabel[pricing] || pricing}
                  </span>
                )}
              </div>
              <p className="font-body text-on-surface-variant">{description}</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-3">
            <Link
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span className="material-symbols-outlined mr-2">open_in_new</span>
              Website
            </Link>
            {docsUrl && (
              <Link
                href={docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <span className="material-symbols-outlined mr-2">description</span>
                Documentation
              </Link>
            )}
            <button
              onClick={(e) => {
                e.preventDefault();
                toggleBookmark(slug);
                toast(bookmarked ? `${name} removed from saved` : `${name} saved`, 'success');
              }}
              className={`btn-secondary ${bookmarked ? 'bg-primary-subtle border-primary text-primary' : ''}`}
            >
              <span className={`material-symbols-outlined mr-2 ${bookmarked ? 'filled-icon' : ''}`}>
                {bookmarked ? 'bookmark' : 'bookmark_add'}
              </span>
              {bookmarked ? 'Saved' : 'Save'}
            </button>
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Long Description */}
            {longDescription && (
              <section className="card-surface p-6 rounded-2xl">
                <h2 className="font-sans text-xl font-bold text-on-surface mb-4">Overview</h2>
                <div className="font-body text-on-surface-variant leading-relaxed">
                  <p>{longDescription}</p>
                </div>
              </section>
            )}

            {/* Stats */}
            {stats && stats.length > 0 && (
              <section className="card-surface p-6 rounded-2xl">
                <h2 className="font-sans text-xl font-bold text-on-surface mb-4">Key Stats</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-2xl font-bold text-on-surface font-sans">{stat.value}</p>
                      <p className="text-xs text-on-surface-tertiary uppercase tracking-wider mt-1">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Free Tier */}
            {freeTier && freeTier.length > 0 && (
              <section className="card-surface p-6 rounded-2xl">
                <h2 className="font-sans text-xl font-bold text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-success">verified</span>
                  Free Tier Includes
                </h2>
                <ul className="space-y-3">
                  {freeTier.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-body text-on-surface-variant">
                      <span className="material-symbols-outlined text-success shrink-0">check_circle</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Code Example */}
            {codeExample && (
              <section className="card-surface p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-sans text-xl font-bold text-on-surface">{codeExample.label}</h2>
                  {codeExample.note && (
                    <span className="text-sm text-on-surface-tertiary">{codeExample.note}</span>
                  )}
                </div>
                <pre className="code-block rounded-xl">
                  <code>{codeExample.code}</code>
                </pre>
              </section>
            )}

            {/* Features */}
            {features && features.length > 0 && (
              <section className="card-surface p-6 rounded-2xl">
                <h2 className="font-sans text-xl font-bold text-on-surface mb-4">Features</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2.5 font-body text-on-surface-variant">
                      <span className="material-symbols-outlined text-primary shrink-0">check</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Rate Limit */}
            {rateLimit && (
              <section className="card-surface p-6 rounded-2xl">
                <h2 className="font-sans text-xl font-bold text-on-surface mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-warning">speed</span>
                  Rate Limits
                </h2>
                <p className="font-body text-on-surface-variant">{rateLimit}</p>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Links */}
            <section className="card-surface p-6 rounded-2xl">
              <h3 className="font-sans text-lg font-semibold text-on-surface mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link
                  href={website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-surface-elevated hover:bg-surface-border transition-colors"
                >
                  <span className="material-symbols-outlined text-on-surface-tertiary">home</span>
                  <span className="font-body text-sm text-on-surface">Website</span>
                </Link>
                {docsUrl && (
                  <Link
                    href={docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface-elevated hover:bg-surface-border transition-colors"
                  >
                    <span className="material-symbols-outlined text-on-surface-tertiary">description</span>
                    <span className="font-body text-sm text-on-surface">Documentation</span>
                  </Link>
                )}
              </div>
            </section>

            {/* Tags */}
            <section className="card-surface p-6 rounded-2xl">
              <h3 className="font-sans text-lg font-semibold text-on-surface mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-primary-subtle text-primary px-3 py-1 rounded-full text-xs font-medium border border-primary/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            {/* Related Providers */}
            {relatedProviders.length > 0 && (
              <section className="card-surface p-6 rounded-2xl">
                <h3 className="font-sans text-lg font-semibold text-on-surface mb-4">Related Providers</h3>
                <div className="space-y-3">
                  {relatedProviders.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/providers/${p.slug}`}
                      className="flex items-center gap-3 p-3 rounded-xl bg-surface-elevated hover:bg-surface-border transition-colors"
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center ${accentBgs[p.slug] || 'bg-primary/10 text-primary'}`}
                      >
                        <span className="material-symbols-outlined">{iconMap[p.slug] || 'category'}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-on-surface truncate font-sans">{p.name}</p>
                        <p className="text-xs text-on-surface-tertiary truncate">{p.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default ProviderDetail;