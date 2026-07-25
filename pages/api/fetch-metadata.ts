import type { NextApiRequest, NextApiResponse } from 'next';

type Metadata = {
  title: string;
  description: string;
  favicon: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Metadata | { error: string }>
) {
  const { url } = req.query;

  if (!url || typeof url !== 'string') {
    return res.status(400).json({ error: 'URL is required' });
  }

  try {
    const parsedUrl = new URL(url);
    const response = await fetch(parsedUrl.href, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; ZerocostBot/1.0)',
      },
      signal: AbortSignal.timeout(10000),
    });

    const html = await response.text();

    const getMeta = (name: string): string => {
      const ogMatch = html.match(
        new RegExp(`<meta[^>]*property=["']og:${name}["'][^>]*content=["']([^"']+)["']`, 'i')
      );
      if (ogMatch) return ogMatch[1];

      const nameMatch = html.match(
        new RegExp(`<meta[^>]*name=["']${name}["'][^>]*content=["']([^"']+)["']`, 'i')
      );
      if (nameMatch) return nameMatch[1];

      if (name === 'title') {
        const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
        if (titleMatch) return titleMatch[1];
      }

      return '';
    };

    const title = getMeta('title');
    const description = getMeta('description');

    let favicon = '';
    const iconMatch = html.match(
      /<link[^>]*rel=["'](icon|shortcut icon)["'][^>]*href=["']([^"']+)["']/i
    );
    if (iconMatch) {
      favicon = iconMatch[2];
      if (favicon.startsWith('/')) {
        favicon = `${parsedUrl.origin}${favicon}`;
      }
    }

    return res.status(200).json({
      title: title || parsedUrl.hostname,
      description: description || '',
      favicon,
    });
  } catch {
    return res.status(500).json({ error: 'Failed to fetch metadata' });
  }
}
