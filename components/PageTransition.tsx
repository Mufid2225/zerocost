import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const handleStart = () => setTransitioning(true);
    const handleComplete = () => setTransitioning(false);

    router.events.on('routeChangeStart', handleStart);
    router.events.on('routeChangeComplete', handleComplete);
    router.events.on('routeChangeError', handleComplete);

    return () => {
      router.events.off('routeChangeStart', handleStart);
      router.events.off('routeChangeComplete', handleComplete);
      router.events.off('routeChangeError', handleComplete);
    };
  }, [router]);

  return (
    <div
      className={`transition-opacity duration-200 ${
        transitioning ? 'opacity-60' : 'opacity-100'
      }`}
    >
      {children}
    </div>
  );
}
