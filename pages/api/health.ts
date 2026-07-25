import type { NextApiRequest, NextApiResponse } from 'next';
import { allProviders } from '../../data/providers';

interface HealthResult {
  slug: string;
  name: string;
  status: 'up' | 'down' | 'unknown';
  latency: number;
  checkedAt: string;
}

const healthEndpoints: Record<string, string> = {
  'hugging-face': 'https://api-inference.huggingface.co/models/gpt2',
  'google-gemini': 'https://generativelanguage.googleapis.com/',
  groq: 'https://api.groq.com/openai/v1/models',
  openai: 'https://api.openai.com/v1/models',
  replicate: 'https://api.replicate.com/v1/models',
  'mistral-ai': 'https://api.mistral.ai/v1/models',
  anthropic: 'https://api.anthropic.com/v1/messages',
  cohere: 'https://api.cohere.com/v1/models',
  deepseek: 'https://api.deepseek.com/v1/models',
};

async function checkHealth(slug: string): Promise<HealthResult> {
  const url = healthEndpoints[slug];
  const provider = allProviders.find((p) => p.slug === slug);

  if (!url || !provider) {
    return {
      slug,
      name: provider?.name || slug,
      status: 'unknown',
      latency: 0,
      checkedAt: new Date().toISOString(),
    };
  }

  const start = Date.now();
  try {
    const response = await fetch(url, {
      method: 'GET',
      signal: AbortSignal.timeout(8000),
      headers: { Accept: 'application/json' },
    });
    const latency = Date.now() - start;

    const isUp =
      response.ok ||
      response.status === 401 ||
      response.status === 403 ||
      response.status === 405;

    return {
      slug,
      name: provider.name,
      status: isUp ? 'up' : 'down',
      latency,
      checkedAt: new Date().toISOString(),
    };
  } catch {
    return {
      slug,
      name: provider.name,
      status: 'down',
      latency: Date.now() - start,
      checkedAt: new Date().toISOString(),
    };
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ providers: HealthResult[] } | { error: string }>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { slug } = req.query;

  if (slug && typeof slug === 'string') {
    const result = await checkHealth(slug);
    return res.status(200).json({ providers: [result] });
  }

  const results = await Promise.all(
    allProviders
      .filter((p) => p.status !== 'draft')
      .map((p) => checkHealth(p.slug))
  );

  return res.status(200).json({ providers: results });
}
