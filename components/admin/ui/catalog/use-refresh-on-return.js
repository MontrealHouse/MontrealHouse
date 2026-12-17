import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const VISIBILITY_EVENT = 'visibilitychange';
const VISIBLE_STATE = 'visible';

function useRefreshOnReturn() {
  const router = useRouter();
  const [isAwaitingReturn, setIsAwaitingReturn] = useState(false);

  useEffect(() => {
    if (!isAwaitingReturn) {
      return undefined;
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === VISIBLE_STATE) {
        setIsAwaitingReturn(false);
        router.refresh();
      }
    };

    document.addEventListener(VISIBILITY_EVENT, handleVisibilityChange);

    return () => {
      document.removeEventListener(VISIBILITY_EVENT, handleVisibilityChange);
    };
  }, [isAwaitingReturn, router]);

  const handleOpen = () => {
    setIsAwaitingReturn(true);
  };

  return { handleOpen };
}

export { useRefreshOnReturn };
