import type { NextApiRequest, NextApiResponse } from 'next';
import { allProviders, type Provider } from '@/data/providers';

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ providers: Provider[]; total: number } | { error: string }>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { search, category, page = '1', limit = '20' } = req.query;

  let filtered = allProviders.filter((p) => p.status !== 'draft');

  // Search filter
  if (search && typeof search === 'string') {
    const term = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.tags.some((t) => t.toLowerCase().includes(term))
    );
  }

  // Category filter
  if (category && typeof category === 'string') {
    filtered = filtered.filter((p) =>
      p.tags.some((t) => t.toLowerCase() === category.toLowerCase())
    );
  }

  // Pagination
  const pageNum = parseInt(page as string, 10) || 1;
  const limitNum = Math.min(parseInt(limit as string, 10) || 20, 50);
  const start = (pageNum - 1) * limitNum;
  const paged = filtered.slice(start, start + limitNum);

  return res.status(200).json({
    providers: paged,
    total: filtered.length,
  });
}
