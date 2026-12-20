import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

interface OfflineIndicatorProps {
  text?: string;
}

export function OfflineIndicator({
  text = 'Hors ligne — version enregistrée affichée',
}: OfflineIndicatorProps) {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 right-4 sm:right-auto z-50 pop-box rounded-xl bg-[#3E2A2A] text-[#FDF7F4] px-4 py-2.5 text-[12px] font-extrabold inline-flex items-center gap-2"
    >
      <WifiOff className="w-4 h-4 text-[#E8C5B8] shrink-0" aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}
