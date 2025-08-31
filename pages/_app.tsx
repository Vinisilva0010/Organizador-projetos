import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { useEffect } from 'react';

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    // Em desenvolvimento, usar sw-dev.js, em produção next-pwa cria automaticamente
    if ('serviceWorker' in navigator) {
      const swPath = process.env.NODE_ENV === 'development' ? '/sw-dev.js' : '/sw.js';
      navigator.serviceWorker.register(swPath).catch(console.error);
    }
  }, []);

  return <Component {...pageProps} />;
}

