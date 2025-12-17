import { useEffect, useState } from 'react';
import { Network } from '@capacitor/network';

export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    Network.getStatus().then(s => setIsOnline(s.connected));

    const listener = Network.addListener('networkStatusChange', s => {
      setIsOnline(s.connected);
    });

    return () => {
      listener.then(l => l.remove());
    };
  }, []);

  return isOnline;
}
