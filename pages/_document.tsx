import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="pt-BR">
      <Head>
        <meta name="application-name" content="Organizador de Trabalhos" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Organizador" />
        <meta name="description" content="Organize seus projetos de automações, sites, apps e agentes" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/icons/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#3b82f6" />
        <meta name="msapplication-tap-highlight" content="no" />
        <meta name="theme-color" content="#3b82f6" />

        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.svg" />
        <link rel="icon" type="image/svg+xml" sizes="32x32" href="/icons/favicon-32x32.svg" />
        <link rel="icon" type="image/svg+xml" sizes="16x16" href="/icons/favicon-16x16.svg" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="mask-icon" href="/icons/safari-pinned-tab.svg" color="#3b82f6" />
        <link rel="shortcut icon" href="/favicon.ico" />
        
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Organizador de Trabalhos" />
        <meta name="twitter:description" content="Organize seus projetos de automações, sites, apps e agentes" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Organizador de Trabalhos" />
        <meta property="og:description" content="Organize seus projetos de automações, sites, apps e agentes" />
        <meta property="og:site_name" content="Organizador de Trabalhos" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

