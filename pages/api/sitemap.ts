import type { NextApiRequest, NextApiResponse } from 'next';
import { allProviders } from '@/data/providers';

const baseUrl = 'https://zerocost-ai.vercel.app';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const staticPages = [
    { path: '', priority: '1.0', changefreq: 'weekly' },
    { path: '/categories', priority: '0.8', changefreq: 'weekly' },
    { path: '/saved', priority: '0.3', changefreq: 'monthly' },
  ];

  const providerPages = allProviders
    .filter((p) => p.status !== 'draft')
    .map((p) => ({
      path: `/providers/${p.slug}`,
      priority: '0.7',
      changefreq: 'monthly' as const,
    }));

  const allPages = [...staticPages, ...providerPages];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allPages
    .map(
      (page) => `
  <url>
    <loc>${baseUrl}${page.path}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
    )
    .join('')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml');
  res.status(200).send(sitemap);
}
