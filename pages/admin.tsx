import { useState, useEffect } from 'react';
import type { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '@components/Layout';
import { useToast } from '@components/ToastProvider';
import { allProviders, type Provider } from '@/data/providers';
import { iconMap } from '@/data/iconMap';

const ADMIN_PASSWORD = 'zerocost2026';

const defaultProvider = {
  slug: '',
  name: '',
  initials: '',
  description: '',
  longDescription: '',
  website: '',
  docsUrl: '',
  tags: [] as string[],
  stats: [{ label: '', value: '' }],
  freeTier: [''],
  codeExample: { label: 'Quick Start', code: '', note: '' },
  features: [''],
  relatedSlugs: [] as string[],
  status: 'published' as 'published' | 'draft',
};

const AdminPage: NextPage = () => {
  const { toast } = useToast();
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [providers, setProviders] = useState<Provider[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<Provider>({ ...defaultProvider });
  const [fetching, setFetching] = useState(false);
  const [showDrafts, setShowDrafts] = useState(false);
  const [health, setHealth] = useState<Record<string, string>>({});
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('zerocost-admin-providers');
    if (stored) {
      try {
        setProviders(JSON.parse(stored));
      } catch {
        setProviders(allProviders);
      }
    } else {
      setProviders(allProviders);
    }
  }, []);

  const saveProviders = (ps: Provider[]) => {
    setProviders(ps);
    localStorage.setItem('zerocost-admin-providers', JSON.stringify(ps));
  };

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      toast('Welcome, admin!', 'success');
    } else {
      toast('Wrong password', 'error');
    }
  };

  const resetForm = () => {
    setForm({ ...defaultProvider });
    setEditing(null);
  };

  const fetchMetadata = async () => {
    if (!form.website) {
      toast('Enter a website URL first', 'error');
      return;
    }
    setFetching(true);
    try {
      const res = await fetch(`/api/fetch-metadata?url=${encodeURIComponent(form.website)}`);
      const data = await res.json();
      if (data.title) {
        setForm((prev) => ({
          ...prev,
          name: prev.name || data.title,
          description: prev.description || data.description,
          slug: prev.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
          initials: prev.initials || data.title.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase(),
        }));
      }
      toast('Metadata fetched', 'success');
    } catch {
      toast('Failed to fetch metadata', 'error');
    }
    setFetching(false);
  };

  const startEdit = (p: Provider) => {
    setForm({ ...p, tags: [...p.tags], features: [...(p.features || [''])], freeTier: [...(p.freeTier || [''])] });
    setEditing(p.slug);
  };

  const handleSave = () => {
    if (!form.name || !form.slug) {
      toast('Name and slug are required', 'error');
      return;
    }
    const exists = providers.find((p) => p.slug === form.slug && p.slug !== editing);
    if (exists) {
      toast('Slug already exists', 'error');
      return;
    }
    if (editing) {
      saveProviders(providers.map((p) => (p.slug === editing ? form : p)));
      toast('Provider updated', 'success');
    } else {
      saveProviders([...providers, form]);
      toast('Provider added', 'success');
    }
    resetForm();
  };

  const handleDelete = (slug: string) => {
    if (confirm(`Delete ${providers.find((p) => p.slug === slug)?.name}?`)) {
      saveProviders(providers.filter((p) => p.slug !== slug));
      toast('Provider deleted', 'success');
      if (editing === slug) resetForm();
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(providers, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'providers.json';
    a.click();
    URL.revokeObjectURL(url);
    toast('Data exported', 'success');
  };

  const checkAllHealth = async () => {
    setChecking(true);
    try {
      const res = await fetch('/api/health');
      const data = await res.json();
      const statusMap: Record<string, string> = {};
      data.providers.forEach((p: { slug: string; status: string }) => {
        statusMap[p.slug] = p.status;
      });
      setHealth(statusMap);
      toast(`Checked ${data.providers.length} providers`, 'info');
    } catch {
      toast('Health check failed', 'error');
    }
    setChecking(false);
  };

  if (!authed) {
    return (
      <>
        <Head><title>Admin - AI Providers</title></Head>
        <div className="min-h-screen bg-surface flex items-center justify-center px-margin-mobile">
          <div className="w-full max-w-sm">
            <div className="text-center mb-8">
              <span className="material-symbols-outlined text-primary text-4xl mb-2">lock</span>
              <h1 className="font-sans text-2xl font-bold text-on-surface">Admin Access</h1>
            </div>
            <div className="card-surface p-6 rounded-2xl">
              <input
                className="w-full bg-surface-elevated border border-surface-border rounded-xl px-4 py-3 text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none mb-4"
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
              <button
                onClick={handleLogin}
                className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-hover transition-all shadow-lg shadow-primary/25"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head><title>Admin - AI Providers Directory</title></Head>
      <div className="bg-surface text-on-surface min-h-screen">
        <Layout activePage="explore">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-sans text-2xl font-bold text-on-surface mb-1">Admin Dashboard</h1>
              <p className="text-sm text-on-surface-variant">
                {providers.length} providers — editing local storage
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={handleExport} className="btn-secondary text-sm px-4 py-2">Export JSON</button>
            </div>
          </div>

          {/* Add/Edit Form */}
          <section className="card-surface p-6 rounded-2xl mb-8">
            <h2 className="font-sans text-lg font-semibold text-on-surface mb-4">
              {editing ? `Edit: ${editing}` : 'Add New Provider'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                className="w-full bg-surface-elevated border border-surface-border rounded-xl px-4 py-2.5 text-on-surface focus:border-primary outline-none"
                placeholder="Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value, initials: e.target.value ? e.target.value.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase() : '' })}
              />
              <input
                className="w-full bg-surface-elevated border border-surface-border rounded-xl px-4 py-2.5 text-on-surface focus:border-primary outline-none"
                placeholder="Slug * (e.g. hugging-face)"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
              />
              <div className="md:col-span-2">
                <textarea
                  className="w-full bg-surface-elevated border border-surface-border rounded-xl px-4 py-2.5 text-on-surface focus:border-primary outline-none resize-none"
                  placeholder="Description"
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <textarea
                  className="w-full bg-surface-elevated border border-surface-border rounded-xl px-4 py-2.5 text-on-surface focus:border-primary outline-none resize-none"
                  placeholder="Long description (optional)"
                  rows={2}
                  value={form.longDescription || ''}
                  onChange={(e) => setForm({ ...form, longDescription: e.target.value })}
                />
              </div>
              <div className="relative">
                <input
                  className="w-full bg-surface-elevated border border-surface-border rounded-xl px-4 py-2.5 text-on-surface focus:border-primary outline-none pr-24"
                  placeholder="Website URL"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
                <button
                  onClick={fetchMetadata}
                  disabled={fetching}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-primary/10 text-primary px-3 py-1 rounded-lg text-xs font-medium hover:bg-primary/20 transition-colors disabled:opacity-50"
                >
                  {fetching ? 'Fetching...' : 'Fetch'}
                </button>
              </div>
              <input
                className="w-full bg-surface-elevated border border-surface-border rounded-xl px-4 py-2.5 text-on-surface focus:border-primary outline-none"
                placeholder="Docs URL (optional)"
                value={form.docsUrl || ''}
                onChange={(e) => setForm({ ...form, docsUrl: e.target.value })}
              />
              <div className="md:col-span-2">
                <input
                  className="w-full bg-surface-elevated border border-surface-border rounded-xl px-4 py-2.5 text-on-surface focus:border-primary outline-none"
                  placeholder="Tags (comma separated: API, Open Source, Free Tier)"
                  value={form.tags.join(', ')}
                  onChange={(e) => setForm({ ...form, tags: e.target.value.split(',').map((t: string) => t.trim()).filter(Boolean) })}
                />
              </div>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <div
                    onClick={() => setForm({ ...form, status: form.status === 'published' ? 'draft' : 'published' })}
                    className={`w-10 h-6 rounded-full transition-colors relative ${form.status === 'published' ? 'bg-primary' : 'bg-surface-border'}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${form.status === 'published' ? 'translate-x-5' : 'translate-x-1'}`} />
                  </div>
                  <span className="text-sm text-on-surface capitalize">{form.status || 'draft'}</span>
                </label>
              </div>
              <div className="md:col-span-2">
                <textarea
                  className="w-full bg-surface-elevated border border-surface-border rounded-xl px-4 py-2.5 text-on-surface focus:border-primary outline-none resize-none font-mono text-sm"
                  placeholder="Code snippet"
                  rows={4}
                  value={form.codeExample?.code || ''}
                  onChange={(e) => setForm({ ...form, codeExample: { ...form.codeExample!, code: e.target.value } })}
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={handleSave} className="bg-primary text-white px-6 py-2.5 rounded-xl font-bold hover:bg-primary-hover transition-all shadow-lg shadow-primary/25">
                {editing ? 'Update' : 'Add'} Provider
              </button>
              {editing && (
                <button onClick={resetForm} className="btn-secondary px-6 py-2.5 rounded-xl">
                  Cancel
                </button>
              )}
            </div>
          </section>

          {/* Provider List */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-sans text-lg font-semibold text-on-surface">All Providers</h2>
              <div className="flex items-center gap-3">
                <button
                  onClick={checkAllHealth}
                  disabled={checking}
                  className={`text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${checking ? 'bg-surface-elevated text-on-surface-variant' : 'bg-primary/10 text-primary hover:bg-primary/20'}`}
                >
                  {checking ? 'Checking...' : 'Check Health'}
                </button>
                <span className="text-sm text-on-surface-variant">Show drafts</span>
                <div
                  onClick={() => setShowDrafts(!showDrafts)}
                  className={`w-10 h-6 rounded-full transition-colors relative cursor-pointer ${showDrafts ? 'bg-primary' : 'bg-surface-border'}`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${showDrafts ? 'translate-x-5' : 'translate-x-1'}`} />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              {providers
                .filter((p) => showDrafts || p.status === 'published' || !p.status)
                .map((p) => (
                  <div
                    key={p.slug}
                    className="card-surface p-4 rounded-xl flex items-center justify-between group"
                  >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-sm">smart_toy</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-on-surface font-sans">{p.name}</p>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          (p.status || 'published') === 'published'
                            ? 'bg-success/10 text-success'
                            : 'bg-warning/10 text-warning'
                        }`}>
                          {p.status || 'published'}
                        </span>
                        {health[p.slug] && (
                          <span className={`w-2 h-2 rounded-full ${
                            health[p.slug] === 'up' ? 'bg-success' :
                            health[p.slug] === 'down' ? 'bg-error' : 'bg-warning'
                          }`} title={`API ${health[p.slug]}`} />
                        )}
                      </div>
                        <p className="text-xs text-on-surface-variant">/{p.slug}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => startEdit(p)}
                        className="text-on-surface-variant hover:text-primary transition-colors p-1"
                      >
                        <span className="material-symbols-outlined text-lg">edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(p.slug)}
                        className="text-on-surface-variant hover:text-error transition-colors p-1"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        </Layout>
      </div>
    </>
  );
};

export default AdminPage;
