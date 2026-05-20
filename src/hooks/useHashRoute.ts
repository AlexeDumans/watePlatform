import { useEffect, useState } from 'react';

function getCurrentHash(defaultHash: string) {
  return window.location.hash || defaultHash;
}

export function useHashRoute(defaultHash = '#home') {
  const [hash, setHash] = useState(() => getCurrentHash(defaultHash));

  useEffect(() => {
    function handleHashChange() {
      setHash(getCurrentHash(defaultHash));
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [defaultHash]);

  return hash;
}
