export type Provider = {
  slug: string;
  name: string;
  initials: string;
  description: string;
  longDescription?: string;
  website: string;
  docsUrl?: string;
  tags: string[];
  stats?: { label: string; value: string }[];
  freeTier?: string[];
  codeExample?: { label: string; code: string; note?: string };
  features?: string[];
  relatedSlugs?: string[];
  status?: 'published' | 'draft';
  pricing?: 'free' | 'freemium' | 'paid';
  rateLimit?: string;
};

export const allProviders: Provider[] = [
  {
    slug: 'nvidia-nim',
    name: 'NVIDIA NIM',
    initials: 'NV',
    description:
      'Free serverless APIs for deploying and running optimized AI models with NVIDIA inference microservices.',
    longDescription:
      'NVIDIA NIM (NVIDIA Inference Microservices) are easy-to-use microservices for accelerating foundation model deployment on any cloud or data center. Part of NVIDIA AI Enterprise, NIM provides production-grade runtimes with ongoing security updates. Offers free serverless APIs for development with access to leading open models like Llama, Nemotron, and DeepSeek.',
    website: 'https://build.nvidia.com',
    docsUrl: 'https://docs.nvidia.com/nim/index.html',
    tags: ['API', 'Free Tier', 'Open Source', 'Models'],
    stats: [
      { label: 'Models', value: '50+' },
      { label: 'Free API', value: 'Yes' },
      { label: 'Type', value: 'Serverless' },
    ],
    freeTier: [
      'Free serverless API endpoints',
      'No credit card required',
      'Access to Llama, Nemotron, DeepSeek models',
      'OpenAI-compatible API format',
    ],
    codeExample: {
      label: 'Quick Start',
      code: `curl -X POST https://integrate.api.nvidia.com/v1/chat/completions \\
  -H "Authorization: Bearer ***" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "nvidia/llama-3.3-70b-instruct",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`,
      note: 'Get your free API key at build.nvidia.com',
    },
    features: [
      '50+ optimized AI models',
      'Free serverless inference endpoints',
      'OpenAI-compatible API',
      'Self-hosted option via Docker',
      'Production-grade runtimes',
      'Advanced reasoning, vision, and speech models',
    ],
    relatedSlugs: [],
    pricing: 'free',
    rateLimit: 'Free tier with rate limits',
  },
];

export const providerBySlug = (slug: string): Provider | undefined =>
  allProviders.find((p) => p.slug === slug);
