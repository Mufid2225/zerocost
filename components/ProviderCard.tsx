import Link from 'next/link';
import { type Provider } from '@/data/providers';
import { useBookmarks } from '@/hooks';
import { useToast } from './ToastProvider';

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

export default function ProviderCard({
  slug,
  name,
  description,
  tags,
}: Provider) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { toast } = useToast();
  const bookmarked = isBookmarked(slug);

  return (
    <article className="glass-card p-6 rounded-xl flex flex-col h-full group">
      <div className="flex justify-between items-start mb-6">
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center ${accentBgs[slug] || 'bg-primary/10 text-primary'}`}
        >
          <span className="material-symbols-outlined">{iconMap[slug] || 'category'}</span>
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleBookmark(slug);
            toast(
              bookmarked ? `${name} removed from saved` : `${name} saved`,
              'success'
            );
          }}
          className={`transition-colors ${bookmarked ? 'text-primary' : 'text-outline cursor-pointer hover:text-primary'}`}
          aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
        >
          <span className={`material-symbols-outlined ${bookmarked ? 'filled-icon' : ''}`}>
            bookmark
          </span>
        </button>
      </div>
      <h3 className="font-h3 text-h3 text-on-surface mb-2 group-hover:text-primary transition-colors">
        {name}
      </h3>
      <p className="font-body text-body text-on-surface-variant flex-grow mb-6 leading-relaxed">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="bg-primary/10 text-primary px-3 py-1 rounded-full text-label-sm font-label-sm"
          >
            {tag}
          </span>
        ))}
        {tags.length > 2 && (
          <span className="bg-surface-container-high text-on-surface-variant px-3 py-1 rounded-full text-label-sm font-label-sm">
            +{tags.length - 2}
          </span>
        )}
      </div>
      <div className="mt-6 flex flex-col gap-2">
        <Link
          href={`/providers/${slug}`}
          className="btn-secondary w-full text-center"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
