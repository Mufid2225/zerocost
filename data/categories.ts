export type Category = {
  id: string;
  label: string;
  description: string;
  icon: string;
  color: string;
  filter: (tag: string) => boolean;
};

export const categories: Category[] = [
  {
    id: 'all',
    label: 'All',
    description: '',
    icon: '',
    color: '',
    filter: () => true,
  },
  {
    id: 'llm',
    label: 'LLM',
    description: 'Chatbots, text generation, and conversational AI',
    icon: 'smart_toy',
    color: 'bg-blue-500/10 text-blue-400',
    filter: (t) => ['Claude', 'GPT', 'Open Weights'].includes(t),
  },
  {
    id: 'api',
    label: 'API',
    description: 'Direct API access and integrations',
    icon: 'api',
    color: 'bg-green-500/10 text-green-400',
    filter: (t) => t === 'API',
  },
  {
    id: 'open-source',
    label: 'Open Source',
    description: 'Community-driven open models and tools',
    icon: 'code',
    color: 'bg-orange-500/10 text-orange-400',
    filter: (t) => t === 'Open Source',
  },
  {
    id: 'image-gen',
    label: 'Image Gen',
    description: 'AI-powered image creation and editing',
    icon: 'palette',
    color: 'bg-purple-500/10 text-purple-400',
    filter: (t) => t === 'Image Gen',
  },
  {
    id: 'multimodal',
    label: 'Multimodal',
    description: 'Text, image, audio, and video AI',
    icon: 'dynamic_form',
    color: 'bg-cyan-500/10 text-cyan-400',
    filter: (t) => t === 'Multimodal',
  },
  {
    id: 'embeddings',
    label: 'Embeddings',
    description: 'Vector embeddings and semantic search',
    icon: 'database',
    color: 'bg-yellow-500/10 text-yellow-400',
    filter: (t) => t === 'Embeddings',
  },
  {
    id: 'deployment',
    label: 'Deployment',
    description: 'Cloud hosting and model deployment',
    icon: 'cloud_upload',
    color: 'bg-emerald-500/10 text-emerald-400',
    filter: (t) => ['Deployment', 'Developer Tools'].includes(t),
  },
  {
    id: 'safety',
    label: 'Safety & Research',
    description: 'AI safety and research organizations',
    icon: 'shield',
    color: 'bg-red-500/10 text-red-400',
    filter: (t) => t === 'Safety First',
  },
];

/** Simple label list for the home page filter chips (excludes 'All') */
export const categoryLabels = categories
  .filter((c) => c.id !== 'all')
  .map((c) => c.label);
