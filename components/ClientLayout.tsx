'use client';

import { useEffect, useState } from 'react';
import SmoothScrollProvider from './SmoothScrollProvider';
import Preloader from './Preloader';

const PRELOADER_TIMEOUT_MS = 1000;

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    const dismissPreloader = () => {
      setShowPreloader(false);
    };

    const timeoutId = window.setTimeout(dismissPreloader, PRELOADER_TIMEOUT_MS);

    if (document.readyState !== 'loading') {
      dismissPreloader();
    } else {
      document.addEventListener('DOMContentLoaded', dismissPreloader, { once: true });
    }

    return () => {
      window.clearTimeout(timeoutId);
      document.removeEventListener('DOMContentLoaded', dismissPreloader);
    };
  }, []);

  return (
    <>
      <SmoothScrollProvider>{children}</SmoothScrollProvider>
      {showPreloader ? <Preloader /> : null}
    </>
  );
}
