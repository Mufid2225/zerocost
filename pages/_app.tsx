import '../styles/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { ToastProvider } from '@components/ToastProvider';
import PageTransition from '@components/PageTransition';

const baseUrl = 'https://zerocost-ai.vercel.app';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ToastProvider>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta charSet="utf-8" />

        {/* SEO */}
        <title>ZeroCost AI Providers — Free AI APIs &amp; Tools Directory</title>
        <meta
          name="description"
          content="Curated directory of free AI providers, APIs, and developer tools. Discover, compare, and integrate top-tier AI services with zero upfront cost."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={baseUrl} />

        {/* OG / Social */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={baseUrl} />
        <meta property="og:site_name" content="ZeroCost AI Providers" />
        <meta
          property="og:title"
          content="ZeroCost AI Providers — Free AI APIs &amp; Tools Directory"
        />
        <meta
          property="og:description"
          content="Curated directory of free AI providers, APIs, and developer tools. Discover, compare, and integrate top-tier AI services with zero upfront cost."
        />
        <meta property="og:image" content={`${baseUrl}/og.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ZeroCost AI Providers — Free AI APIs &amp; Tools Directory" />
        <meta
          name="twitter:description"
          content="Curated directory of free AI providers, APIs, and developer tools."
        />
        <meta name="twitter:image" content={`${baseUrl}/og.png`} />

        {/* Theme */}
        <meta name="theme-color" content="#ffffff" />
        <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧠</text></svg>" />
      </Head>

      {/* Skip to content - a11y */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to content
      </a>

      <div id="main-content">
        <PageTransition>
          <Component {...pageProps} />
        </PageTransition>
      </div>

      {/* Plausible Analytics */}
      <script
        defer
        data-domain="zerocost-ai.vercel.app"
        src="https://plausible.io/js/script.js"
      />

      {/* Reset theme to light on load */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              localStorage.setItem('zerocost-theme', 'light');
              document.documentElement.classList.remove('dark');
              document.documentElement.classList.add('light');
            })();
          `,
        }}
      />
    </ToastProvider>
  );
}
