import Link from 'next/link';
import { type Provider } from '@/data/providers';
import { iconMap, accentBgs } from '@/data/iconMap';
import { useBookmarks } from '@/hooks';
import { useToast } from './ToastProvider';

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

export default function ProviderCard({
  slug,
  name,
  description,
  tags,
  pricing,
  stats,
}: Provider) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { toast } = useToast();
  const bookmarked = isBookmarked(slug);

  return (
    <article className="card-surface card-hoverable p-6 flex flex-col h-full group">
      {/* Header: icon + bookmark */}
      <div className="flex justify-between items-start mb-5">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${accentBgs[slug] || 'bg-primary/10 text-primary'}`}
        >
          <span className="material-symbols-outlined text-xl">{iconMap[slug] || 'category'}</span>
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleBookmark(slug);
            toast(bookmarked ? `${name} removed from saved` : `${name} saved`, 'success');
          }}
          className={`transition-all ${bookmarked ? 'text-primary' : 'text-on-surface-tertiary cursor-pointer hover:text-primary hover:scale-110'}`}
          aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
        >
          <span className={`material-symbols-outlined ${bookmarked ? 'filled-icon' : ''}`}>
            bookmark
          </span>
        </button>
      </div>

      {/* Title + pricing badge */}
      <div className="flex items-center gap-2.5 mb-3 flex-wrap">
        <h3 className="font-sans text-h3 font-semibold text-on-surface group-hover:text-primary transition-colors">
          {name}
        </h3>
        {pricing && (
          <span
            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${pricingColor[pricing] || pricingColor.free}`}
          >
            {pricingLabel[pricing] || pricing}
          </span>
        )}
      </div>

      <p className="font-body text-body text-on-surface-variant flex-grow mb-5 leading-relaxed">
        {description}
      </p>

      {/* Stats */}
      {stats && stats.length > 0 && (
        <div className="flex gap-6 mb-5 pb-5 border-b border-surface-border">
          {stats.slice(0, 3).map((stat) => (
            <div key={stat.label}>
              <p className="text-sm font-bold text-on-surface font-sans">{stat.value}</p>
              <p className="text-[10px] text-on-surface-tertiary uppercase tracking-wider mt-0.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-5">
        {tags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="bg-primary-subtle text-primary px-3 py-1 rounded-full text-label border border-primary/10"
          >
            {tag}
          </span>
        ))}
        {tags.length > 2 && (
          <span className="bg-surface-elevated text-on-surface-variant px-3 py-1 rounded-full text-label border border-surface-border">
            +{tags.length - 2}
          </span>
        )}
      </div>

      {/* CTA */}
      <div className="mt-auto">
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