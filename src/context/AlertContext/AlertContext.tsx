import React, { type ReactNode, useEffect } from 'react';

import { useToaster } from 'rsuite';
import type { ToastContainerProps } from 'rsuite/cjs/toaster/ToastContainer';

import { setGlobalToaster } from '../../shared/Alert/Alert.tsx';

interface AlertProviderProps {
  children: ReactNode;
}

export const AlertProvider: React.FC<AlertProviderProps> = ({ children }) => {
  const toaster = useToaster();

  useEffect(() => {
    const wrappedToaster = {
      ...toaster,
      push: (message: ReactNode, options?: ToastContainerProps) => {
        const result = toaster.push(message, options);

        return typeof result === 'string' ? result : '';
      },
    };

    setGlobalToaster(wrappedToaster);
  }, [toaster]);

  return children;
};
