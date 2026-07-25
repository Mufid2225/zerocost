import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '@components/Layout';
import { useBookmarks } from '@/hooks';
import { providerBySlug } from '@/data/providers';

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
  'hugging-face': 'bg-yellow-500/20 text-yellow-400',
  anthropic: 'bg-primary/20 text-primary',
  'google-gemini': 'bg-blue-500/20 text-blue-400',
  'mistral-ai': 'bg-orange-500/20 text-orange-400',
  groq: 'bg-green-500/20 text-green-400',
  replicate: 'bg-purple-500/20 text-purple-400',
  openai: 'bg-emerald-500/20 text-emerald-400',
  cohere: 'bg-pink-500/20 text-pink-400',
  deepseek: 'bg-indigo-500/20 text-indigo-400',
};

const SavedPage: NextPage = () => {
  const { bookmarks, mounted } = useBookmarks();

  if (!mounted) return null;

  const savedProviders = bookmarks
    .map((slug) => providerBySlug(slug))
    .filter(Boolean);

  return (
    <>
      <Head>
        <title>Saved - AI Providers Directory</title>
        <meta name="description" content="Your saved AI providers" />
      </Head>

      <div className="bg-surface text-on-surface min-h-screen selection:bg-primary-container/40 selection:text-on-primary-container">
        <Layout activePage="saved">
          {/* Hero */}
          <div className="mb-unit-xl">
            <h1 className="font-h2 text-h2 md:text-display-lg text-on-surface mb-xs">Your Saved Providers</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Quick access to your favorite AI tools</p>
          </div>

          {/* Empty State */}
          {savedProviders.length === 0 && (
            <section className="mb-unit-xl p-unit-xl border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 mb-md flex items-center justify-center text-on-surface-variant/40">
                <span className="material-symbols-outlined !text-[64px]">bookmark</span>
              </div>
              <h2 className="font-h3 text-h3 text-on-surface mb-xs">No saved providers yet</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-xs mb-lg">
                Browse the directory and save providers you want to revisit
              </p>
              <Link href="/" className="bg-primary-container text-on-primary-fixed hover:brightness-110 transition-all font-label text-label px-xl py-md rounded-lg shadow-lg">
                Explore Providers
              </Link>
            </section>
          )}

          {/* Saved List */}
          {savedProviders.length > 0 && (
            <section>
              <header className="mb-md">
                <h3 className="font-label text-label uppercase tracking-widest text-on-surface-variant opacity-70">
                  {savedProviders.length} Saved {savedProviders.length === 1 ? 'Provider' : 'Providers'}
                </h3>
              </header>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
                {savedProviders.map((provider) =>
                  provider ? (
                    <Link
                      key={provider.slug}
                      href={`/providers/${provider.slug}`}
                      className="glass-card p-6 rounded-xl flex flex-col h-full group"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${accentBgs[provider.slug] || 'bg-primary/10 text-primary'}`}>
                          <span className="material-symbols-outlined">{iconMap[provider.slug] || 'category'}</span>
                        </div>
                        <span className="material-symbols-outlined text-primary filled-icon">bookmark</span>
                      </div>
                      <h4 className="font-h3 text-h3 text-on-surface mb-2 group-hover:text-primary transition-colors">{provider.name}</h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant flex-grow">{provider.description}</p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {provider.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-label-sm font-label-sm">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </Link>
                  ) : null
                )}
              </div>
            </section>
          )}
        </Layout>
      </div>
    </>
  );
};

export default SavedPage;
