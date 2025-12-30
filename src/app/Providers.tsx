'use client';

import { useQueueManager } from '@/hooks/useQueueManager';
import { store } from '@/store/store';
import { Provider } from 'react-redux';

export const QueueController = () => {
  useQueueManager();
  return null;
};

export default function Providers({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
