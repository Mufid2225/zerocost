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
    slug: 'hugging-face',
    name: 'Hugging Face',
    initials: 'HF',
    description:
      'The platform where the machine learning community collaborates on models, datasets, and applications.',
    longDescription:
      'Hugging Face is the leading platform for machine learning collaboration. It hosts over 300K models, 100K datasets, and provides free inference APIs for developers to build AI-powered applications without managing infrastructure.',
    website: 'https://huggingface.co',
    docsUrl: 'https://huggingface.co/docs',
    tags: ['Open Source', 'Models', 'API', 'Community'],
    stats: [
      { label: 'Models', value: '300K+' },
      { label: 'Users', value: '5M+' },
      { label: 'Tier', value: 'Free' },
    ],
    freeTier: [
      '30K requests/month',
      'Free Inference API',
      'Community hosting included',
      'Rate limit: 1000 req/day',
    ],
    codeExample: {
      label: 'Quick Start',
      code: `curl -X POST https://api-inference.huggingface.co/models/gpt2 \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"inputs": "Hello world!"}'`,
      note: 'Get your free API key at huggingface.co/settings/tokens',
    },
    features: [
      '100K+ Models available',
      'Free Inference API',
      'Community Spaces',
      'Datasets Hub',
      'API Key authentication',
    ],
    relatedSlugs: ['anthropic', 'google-gemini'],
    pricing: 'free',
    rateLimit: '1000 req/day',
  },
  {
    slug: 'anthropic',
    name: 'Anthropic',
    initials: 'AN',
    description:
      'AI safety and research company building reliable, interpretable, steerable AI systems like Claude.',
    longDescription:
      'Anthropic is an AI safety and research company dedicated to building reliable, interpretable, and steerable AI systems. Their flagship product Claude offers a generous free tier for developers and researchers.',
    website: 'https://anthropic.com',
    docsUrl: 'https://docs.anthropic.com',
    tags: ['Claude', 'Safety First', 'API'],
    stats: [
      { label: 'Model', value: 'Claude 4' },
      { label: 'Free Tier', value: 'Yes' },
      { label: 'API', value: 'REST' },
    ],
    freeTier: [
      'Free Claude chat access',
      'API credits for developers',
      'Rate limit: 20 req/min',
      '100K context window',
    ],
    codeExample: {
      label: 'Quick Start',
      code: `curl https://api.anthropic.com/v1/messages \\
  -H "x-api-key: YOUR_API_KEY" \\
  -H "anthropic-version: 2023-06-01" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "claude-3-sonnet-20241022",
    "max_tokens": 256,
    "messages": [{"role": "user", "content": "Hello world"}]
  }'`,
      note: 'Get your API key at console.anthropic.com',
    },
    features: [
      'Claude 4 Sonnet & Haiku',
      '100K token context',
      'Vision capabilities',
      'Tool use / function calling',
      'Safety-first design',
    ],
    relatedSlugs: ['hugging-face', 'openai'],
    pricing: 'free',
    rateLimit: '20 req/min',
  },
  {
    slug: 'google-gemini',
    name: 'Google Gemini',
    initials: 'GM',
    description:
      'Google most capable multimodal model, offering a free quota for developers through their API.',
    longDescription:
      'Gemini is Google most advanced multimodal AI model, capable of understanding text, images, audio, video, and code. It offers one of the most generous free tiers in the industry.',
    website: 'https://gemini.google.com',
    docsUrl: 'https://ai.google.dev/docs',
    tags: ['Multimodal', 'API', 'Google'],
    stats: [
      { label: 'Model', value: 'Gemini 2.5' },
      { label: 'Free Tiers', value: 'Yes' },
      { label: 'Modality', value: 'Multi' },
    ],
    freeTier: [
      '60 requests per minute',
      'Free tier for Gemini API',
      'Access to Gemini 2.5 Flash',
      'Up to 1M tokens context',
    ],
    codeExample: {
      label: 'Quick Start',
      code: `curl -X POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=YOUR_API_KEY \\
  -H "Content-Type: application/json" \\
  -d '{
    "contents": [{
      "parts": [{"text": "Explain AI in one sentence"}]
    }]
  }'`,
      note: 'Get your free API key at ai.google.dev',
    },
    features: [
      'Multimodal (text, image, audio, video)',
      '1M token context window',
      'Free tier available',
      'Google AI Studio',
      'Vertex AI integration',
    ],
    relatedSlugs: ['hugging-face', 'groq'],
    pricing: 'free',
    rateLimit: '60 req/min',
  },
  {
    slug: 'mistral-ai',
    name: 'Mistral AI',
    initials: 'MI',
    description:
      'Small team delivering open-weight models that rival the giants with high scientific standards.',
    longDescription:
      'Mistral AI is a French AI company known for producing high-quality open-weight models. Their models compete with much larger organizations while maintaining efficiency and performance.',
    website: 'https://mistral.ai',
    docsUrl: 'https://docs.mistral.ai',
    tags: ['Open Weights', 'Performance', 'API'],
    stats: [
      { label: 'Models', value: 'Mistral Large' },
      { label: 'Open', value: 'Yes' },
      { label: 'Free Tier', value: 'Available' },
    ],
    freeTier: [
      'Free API tier available',
      'Mistral Small & Medium free',
      '500K tokens free per day',
      'Pay-as-you-go for larger models',
    ],
    codeExample: {
      label: 'Quick Start',
      code: `curl https://api.mistral.ai/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "mistral-small-latest",
    "messages": [{"role": "user", "content": "What is AI?"}]
  }'`,
      note: 'Get your API key at console.mistral.ai',
    },
    features: [
      'Open-weight models',
      'Mistral Large, Small, Tiny',
      'Efficient architecture',
      'Le Chat free interface',
      'Available on major clouds',
    ],
    relatedSlugs: ['groq', 'hugging-face'],
    pricing: 'free',
    rateLimit: '500K tokens/day',
  },
  {
    slug: 'groq',
    name: 'Groq',
    initials: 'GQ',
    description:
      'AI inference hardware with ultra-fast LPU technology and a generous free tier for developers.',
    longDescription:
      'Groq has revolutionized AI inference speed with their custom Language Processing Unit (LPU). Their free tier provides incredibly fast inference for popular open-source models.',
    website: 'https://groq.com',
    docsUrl: 'https://console.groq.com/docs',
    tags: ['Fast Inference', 'Free Tier', 'API'],
    stats: [
      { label: 'Speed', value: 'Fastest' },
      { label: 'Free Tier', value: 'Generous' },
      { label: 'Models', value: '8+ Open' },
    ],
    freeTier: [
      'Free API tier available',
      'Rate limit: 30 req/min',
      'Access to Llama, Mixtral, Gemma',
      'No credit card required',
    ],
    codeExample: {
      label: 'Quick Start',
      code: `curl -X POST https://api.groq.com/openai/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "llama-3.3-70b-versatile",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`,
      note: 'Get your free API key at console.groq.com',
    },
    features: [
      'Ultra-fast LPU inference',
      'Llama 3, Mixtral, Gemma support',
      'OpenAI-compatible API',
      'Free tier without credit card',
      'Real-time streaming',
    ],
    relatedSlugs: ['mistral-ai', 'hugging-face'],
    pricing: 'free',
    rateLimit: '30 req/min',
  },
  {
    slug: 'replicate',
    name: 'Replicate',
    initials: 'RP',
    description:
      'Run ML models with one line of code. Deployment and scaling infrastructure for AI models.',
    longDescription:
      'Replicate makes it easy to run machine learning models in the cloud with a simple API. It provides access to thousands of open-source models with pay-as-you-go pricing.',
    website: 'https://replicate.com',
    docsUrl: 'https://replicate.com/docs',
    tags: ['Deployment', 'Developer Tools', 'API'],
    stats: [
      { label: 'Models', value: '50K+' },
      { label: 'Free Tier', value: 'Yes' },
      { label: 'Type', value: 'Cloud' },
    ],
    freeTier: [
      'Free tier for experimentation',
      'Pay-as-you-go pricing',
      'No minimum spend',
      'Credit card required for paid',
    ],
    codeExample: {
      label: 'Quick Start',
      code: `curl -X POST https://api.replicate.com/v1/models/meta/meta-llama-3-70b-instruct/predictions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "input": {
      "prompt": "Hello, world!"
    }
  }'`,
      note: 'Get your API key at replicate.com/account',
    },
    features: [
      '50K+ models available',
      'One-line API integration',
      'Serverless GPU inference',
      'Fine-tuning support',
      'Webhook notifications',
    ],
    relatedSlugs: ['hugging-face', 'groq'],
    pricing: 'free',
    rateLimit: 'Pay-as-you-go',
  },
  {
    slug: 'openai',
    name: 'OpenAI',
    initials: 'OA',
    description:
      'Leading AI research organization behind GPT-4, DALL-E, and Whisper with developer-friendly APIs.',
    longDescription:
      'OpenAI is the pioneer of modern AI with their GPT models, DALL-E image generation, and Whisper speech recognition. They offer a free tier with usage credits for new developers.',
    website: 'https://openai.com',
    docsUrl: 'https://platform.openai.com/docs',
    tags: ['GPT', 'API', 'Image Gen', 'Speech'],
    stats: [
      { label: 'Model', value: 'GPT-4o' },
      { label: 'Free Tier', value: 'Limited' },
      { label: 'Capabilities', value: 'Text+Image' },
    ],
    freeTier: [
      '$5 free credits for new users',
      'Free ChatGPT access',
      'Pay-as-you-go pricing',
      'Rate limits based on tier',
    ],
    codeExample: {
      label: 'Quick Start',
      code: `curl https://api.openai.com/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4o-mini",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`,
      note: 'Get your API key at platform.openai.com',
    },
    features: [
      'GPT-4o, GPT-4o mini',
      'DALL-E 3 image generation',
      'Whisper speech-to-text',
      'Function calling',
      'Assistants API',
    ],
    relatedSlugs: ['anthropic', 'google-gemini'],
    pricing: 'freemium',
    rateLimit: 'Varies by tier',
  },
  {
    slug: 'cohere',
    name: 'Cohere',
    initials: 'CO',
    description:
      'Enterprise AI platform specializing in retrieval-augmented generation (RAG) and embeddings.',
    longDescription:
      'Cohere provides powerful NLP models designed for enterprise use cases, including semantic search, text generation, and embeddings with a focus on data privacy and security.',
    website: 'https://cohere.com',
    docsUrl: 'https://docs.cohere.com',
    tags: ['RAG', 'Embeddings', 'Enterprise', 'API'],
    stats: [
      { label: 'Model', value: 'Command R+' },
      { label: 'Free Tier', value: 'Generous' },
      { label: 'Focus', value: 'Enterprise' },
    ],
    freeTier: [
      'Free API tier with rate limits',
      '100 API calls per minute',
      'Access to Command & Embed models',
      'Free trial credits available',
    ],
    codeExample: {
      label: 'Quick Start',
      code: `curl -X POST https://api.cohere.com/v1/generate \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "command-r-plus",
    "prompt": "Explain AI in simple terms:",
    "max_tokens": 200
  }'`,
      note: 'Get your API key at dashboard.cohere.com',
    },
    features: [
      'Command R+ generation',
      'Embed v3 embeddings',
      'RAG-optimized models',
      'Multi-language support',
      'Enterprise security',
    ],
    relatedSlugs: ['openai', 'anthropic'],
    pricing: 'free',
    rateLimit: '100 req/min',
  },
  {
    slug: 'deepseek',
    name: 'DeepSeek',
    initials: 'DS',
    description:
      'Cutting-edge open-weight models with exceptional reasoning capabilities and competitive pricing.',
    longDescription:
      'DeepSeek offers state-of-the-art open-weight language models that excel in reasoning and mathematical tasks. Their API pricing is among the most competitive in the industry.',
    website: 'https://deepseek.com',
    docsUrl: 'https://platform.deepseek.com',
    tags: ['Open Weights', 'Reasoning', 'API'],
    stats: [
      { label: 'Model', value: 'DeepSeek V3' },
      { label: 'Free Tier', value: 'Available' },
      { label: 'Pricing', value: 'Low Cost' },
    ],
    freeTier: [
      'Free API credits for new users',
      '500K tokens free',
      'Competitive pay-as-you-go',
      'Access to latest models',
    ],
    codeExample: {
      label: 'Quick Start',
      code: `curl https://api.deepseek.com/v1/chat/completions \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "deepseek-chat",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'`,
      note: 'Get your API key at platform.deepseek.com',
    },
    features: [
      'DeepSeek V3 & R1 models',
      'Excellent reasoning',
      'Open-weight access',
      'Low-cost API pricing',
      '1M token context',
    ],
    relatedSlugs: ['mistral-ai', 'groq'],
    pricing: 'free',
    rateLimit: '500K tokens',
  },
];

export const providerBySlug = (slug: string): Provider | undefined =>
  allProviders.find((p) => p.slug === slug);

export const categories = [
  'All',
  'LLM',
  'API',
  'Open Source',
  'Image Gen',
  'Multimodal',
  'Embeddings',
];
