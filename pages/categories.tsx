import { useMemo } from 'react';
import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '@components/Layout';
import { allProviders } from '@/data/providers';

type Category = {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  filter: (tag: string) => boolean;
};

const categories: Category[] = [
  {
    id: 'llm',
    name: 'Large Language Models',
    description: 'Chatbots, text generation, and conversational AI',
    icon: 'smart_toy',
    color: 'bg-blue-500/10 text-blue-400',
    filter: (t) => ['Claude', 'GPT', 'Open Weights'].includes(t),
  },
  {
    id: 'image',
    name: 'Image Generation',
    description: 'AI-powered image creation and editing',
    icon: 'palette',
    color: 'bg-purple-500/10 text-purple-400',
    filter: (t) => t === 'Image Gen',
  },
  {
    id: 'api',
    name: 'API Services',
    description: 'Direct API access and integrations',
    icon: 'api',
    color: 'bg-green-500/10 text-green-400',
    filter: (t) => t === 'API',
  },
  {
    id: 'opensource',
    name: 'Open Source',
    description: 'Community-driven open models and tools',
    icon: 'code',
    color: 'bg-orange-500/10 text-orange-400',
    filter: (t) => t === 'Open Source',
  },
  {
    id: 'multimodal',
    name: 'Multimodal',
    description: 'Text, image, audio, and video AI',
    icon: 'dynamic_form',
    color: 'bg-cyan-500/10 text-cyan-400',
    filter: (t) => t === 'Multimodal',
  },
  {
    id: 'embeddings',
    name: 'Embeddings',
    description: 'Vector embeddings and semantic search',
    icon: 'database',
    color: 'bg-yellow-500/10 text-yellow-400',
    filter: (t) => t === 'Embeddings',
  },
  {
    id: 'deployment',
    name: 'Deployment',
    description: 'Cloud hosting and model deployment',
    icon: 'cloud_upload',
    color: 'bg-emerald-500/10 text-emerald-400',
    filter: (t) => ['Deployment', 'Developer Tools'].includes(t),
  },
  {
    id: 'safety',
    name: 'Safety & Research',
    description: 'AI safety and research organizations',
    icon: 'shield',
    color: 'bg-red-500/10 text-red-400',
    filter: (t) => t === 'Safety First',
  },
];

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
            {categories.map((cat) => (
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
                <h3 className="font-h3 text-h3 text-on-surface mb-unit-sm">{cat.name}</h3>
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
