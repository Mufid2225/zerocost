import { useRouter } from 'next/router';
import Link from 'next/link';
import type { NextPage } from 'next';
import Head from 'next/head';
import { allProviders, providerBySlug } from '@/data/providers';
import { useState } from 'react';

const iconMap: Record<string, string> = {
  'hugging-face': 'smart_toy',
  anthropic: 'shield',
  'google-gemini': 'dynamic_form',
  'mistral-ai': 'bolt',
  groq: 'speed',
  replicate: 'terminal',
  openai: 'auto_awesome',
  cohere: 'neurology',
  deepseek: 'psychology',
};

const accentBgs: Record<string, string> = {
  'hugging-face': 'bg-yellow-500/10 text-yellow-500',
  anthropic: 'bg-primary/10 text-primary',
  'google-gemini': 'bg-blue-500/10 text-blue-400',
  'mistral-ai': 'bg-orange-500/10 text-orange-400',
  groq: 'bg-green-500/10 text-green-400',
  replicate: 'bg-purple-500/10 text-purple-400',
  openai: 'bg-emerald-500/10 text-emerald-400',
  cohere: 'bg-pink-500/10 text-pink-400',
  deepseek: 'bg-indigo-500/10 text-indigo-400',
};

const ProviderDetail: NextPage = () => {
  const router = useRouter();
  const { slug } = router.query;
  const [copied, setCopied] = useState(false);

  const provider = providerBySlug(slug as string);

  if (!provider) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-5xl text-on-surface-variant mb-md block">search_off</span>
          <p className="font-body text-body text-on-surface-variant mb-md">Provider not found</p>
          <Link href="/" className="btn-primary inline-flex">
            <span className="material-symbols-outlined mr-1.5 text-sm">arrow_back</span>
            Back to Directory
          </Link>
        </div>
      </div>
    );
  }

  const relatedProviders = (provider.relatedSlugs || [])
    .map((s) => allProviders.find((p) => p.slug === s))
    .filter(Boolean);

  const handleCopy = async () => {
    if (provider.codeExample) {
      try {
        await navigator.clipboard.writeText(provider.codeExample.code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // fallback
      }
    }
  };

  return (
    <>
      <Head>
        <title>{provider.name} - Free AI Providers</title>
        <meta name="description" content={provider.description} />
      </Head>

      <div className="bg-surface text-on-surface min-h-screen selection:bg-primary-container/40 selection:text-on-primary-container">
        {/* Header */}
        <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30 shadow-sm">
          <nav className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/" className="active:scale-95 transition-transform text-primary">
                <span className="material-symbols-outlined">arrow_back</span>
              </Link>
              <span className="font-h3 text-h3 text-primary">Provider Details</span>
            </div>
          </nav>
        </header>

        <div className="h-16" />

        <main className="max-w-2xl mx-auto px-margin-mobile py-xl">
          {/* Hero Card */}
          <section className="glass-card p-6 rounded-xl mb-6">
            <div className="flex items-start gap-4 mb-4">
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${accentBgs[provider.slug] || 'bg-primary/10 text-primary'}`}>
                <span className="material-symbols-outlined text-3xl">{iconMap[provider.slug] || 'category'}</span>
              </div>
              <div>
                <h2 className="font-h2 text-h2 text-white mb-1">{provider.name}</h2>
                <p className="font-body-sm text-on-surface-variant leading-relaxed">{provider.description}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {provider.tags.map((tag, i) => (
                <span
                  key={tag}
                  className={`px-3 py-1 rounded-full text-label-sm font-label-sm ${
                    i === 0
                      ? 'bg-primary/15 text-primary border border-primary/20'
                      : 'bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          {/* Stats Strip */}
          {provider.stats && (
            <section className="flex justify-between items-center bg-surface-container border border-outline-variant/30 rounded-xl px-4 py-4 mb-6">
              {provider.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex-1 text-center ${
                    i < provider.stats!.length - 1 ? 'border-r border-outline-variant/30' : ''
                  }`}
                >
                  <p className="font-label text-label text-primary font-bold">{stat.value}</p>
                  <p className="font-body-sm text-[10px] text-on-surface-variant uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              ))}
            </section>
          )}

          {/* Free Tier Card */}
          {provider.freeTier && (
            <section className="glass-card p-6 rounded-xl mb-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-primary">stars</span>
                <h3 className="font-label text-label text-white">Free Tier</h3>
              </div>
              <ul className="space-y-3">
                {provider.freeTier.map((item) => (
                  <li key={item} className="flex items-center gap-3 font-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-sm text-green-400">check_circle</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Code Example */}
          {provider.codeExample && (
            <section className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <label className="font-label-sm text-on-surface-variant uppercase tracking-wider">
                  {provider.codeExample.label}
                </label>
                <button
                  onClick={handleCopy}
                  className="text-primary flex items-center gap-1.5 font-label-sm active:opacity-60"
                >
                  <span className="material-symbols-outlined text-sm">
                    {copied ? 'check' : 'content_copy'}
                  </span>
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="code-block whitespace-pre text-sm leading-relaxed">
                {provider.codeExample.code}
              </div>
              {provider.codeExample.note && (
                <p className="mt-3 font-body-sm text-xs text-on-surface-variant/60 italic">
                  {provider.codeExample.note}
                </p>
              )}
            </section>
          )}

          {/* Features */}
          {provider.features && (
            <section className="space-y-3 mb-6">
              {provider.features.map((feat) => (
                <div
                  key={feat}
                  className="flex items-center gap-3 p-2 hover:bg-surface-container/50 transition-colors rounded-lg"
                >
                  <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                  <span className="font-body text-body text-on-surface">{feat}</span>
                </div>
              ))}
            </section>
          )}

          {/* Action Buttons */}
          <section className="space-y-3 mb-12">
            <a
              href={provider.website}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-primary text-on-primary py-3 rounded-xl font-label text-center active:scale-[0.98] transition-transform font-bold hover:brightness-110"
            >
              Visit Website &rarr;
            </a>
            {provider.docsUrl && (
              <a
                href={provider.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-surface-container border border-outline-variant/30 text-on-surface py-3 rounded-xl font-label text-center active:bg-surface-container-high transition-colors"
              >
                View API Docs
              </a>
            )}
          </section>

          {/* Related Providers */}
          {relatedProviders.length > 0 && (
            <section className="mb-12">
              <h3 className="font-h3 text-h3 text-white mb-4">Related Providers</h3>
              <div className="flex gap-4 overflow-x-auto pb-4 -mx-margin-mobile px-margin-mobile no-scrollbar">
                {relatedProviders.map((rp) =>
                  rp ? (
                    <Link
                      key={rp.slug}
                      href={`/providers/${rp.slug}`}
                      className="min-w-[200px] bg-surface-container border border-outline-variant/30 rounded-xl p-4 shrink-0 shadow-sm active:scale-95 transition-transform cursor-pointer hover:border-primary/30"
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-2 ${accentBgs[rp.slug] || 'bg-primary/10 text-primary'}`}>
                        <span className="material-symbols-outlined text-sm">{iconMap[rp.slug] || 'category'}</span>
                      </div>
                      <h4 className="font-label text-label text-white">{rp.name}</h4>
                      <p className="font-body-sm text-xs text-on-surface-variant">{rp.description}</p>
                    </Link>
                  ) : null
                )}
              </div>
            </section>
          )}
        </main>

        {/* Footer */}
        <footer className="w-full border-t border-outline-variant/10 bg-surface-container-lowest">
          <div className="max-w-container-max mx-auto px-margin-mobile py-unit-xl flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary opacity-70">memory</span>
              <span className="font-h3 text-h3 text-primary opacity-70">AI Providers</span>
            </div>
            <div className="flex gap-6 font-body-sm text-body-sm text-on-surface-variant">
              <span className="hover:text-primary cursor-pointer transition-colors">Terms</span>
              <span className="hover:text-primary cursor-pointer transition-colors">Privacy</span>
              <span className="hover:text-primary cursor-pointer transition-colors">Contact</span>
            </div>
            <p className="font-body-sm text-xs text-on-surface-variant/50">
              &copy; {new Date().getFullYear()} AI Providers Directory. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ProviderDetail;