import Link from 'next/link';
import { type Provider } from '@/data/providers';
import { iconMap, accentBgs } from '@/data/iconMap';
import { useBookmarks } from '@/hooks';
import { useToast } from './ToastProvider';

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
