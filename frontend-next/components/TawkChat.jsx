'use client';

import { useEffect } from 'react';

export default function TawkChat({ tawkUri }) {
  useEffect(() => {
    if (!tawkUri) return undefined;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const scriptId = 'tawk-to';
    let script = document.getElementById(scriptId);

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.async = true;
      script.src = tawkUri;
      script.charset = 'UTF-8';
      script.setAttribute('crossorigin', '*');
      document.head.appendChild(script);
    }

    if (window.Tawk_API?.showWidget) {
      window.Tawk_API.showWidget();
    }

    return () => {
      if (window.Tawk_API?.hideWidget) {
        window.Tawk_API.hideWidget();
      }
    };
  }, [tawkUri]);

  return null;
}
