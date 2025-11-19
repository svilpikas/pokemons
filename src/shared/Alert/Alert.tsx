import React, { type ReactNode } from 'react';

import { Message } from 'rsuite';
import type { TypeAttributes } from 'rsuite/cjs/internals/types';
import type { PlacementType } from 'rsuite/cjs/toaster/ToastContainer';

interface ToasterInstance {
  push: (
    message: ReactNode,
    options?: {
      duration?: number;
      placement?: PlacementType;
    },
  ) => string;
  remove: (key: string) => void;
  clear: () => void;
}

let globalToaster: ToasterInstance | null = null;

export const setGlobalToaster = (toaster: ToasterInstance | null): void => {
  globalToaster = toaster;
};

type AlertType = {
  (
    message: string | ReactNode,
    type: TypeAttributes.Status,
    duration?: number,
    placement?: PlacementType,
    onClose?: (event?: React.MouseEvent<HTMLButtonElement>) => void,
  ): string | void;
  info(
    message: string,
    duration?: number,
    onClose?: (event?: React.MouseEvent<HTMLButtonElement>) => void,
  ): string | void;
  success(
    message: string,
    duration?: number,
    onClose?: (event?: React.MouseEvent<HTMLButtonElement>) => void,
  ): string | void;
  warning(
    message: string,
    duration?: number,
    onClose?: (event?: React.MouseEvent<HTMLButtonElement>) => void,
  ): string | void;
  error(
    message: string | ReactNode,
    duration?: number,
    onClose?: (event?: React.MouseEvent<HTMLButtonElement>) => void,
  ): string | void;
  remove(key: string): void;
  clear(): void;
};

export const Alert: AlertType = (message, type = 'info', duration, placement, onClose) => {
  if (!globalToaster) {
    console.error('Alert: toaster not initialized. Please use AlertProvider.');

    return undefined;
  }

  return globalToaster.push(
    <Message showIcon type={type} onClose={onClose} role="alert">
      {message}
    </Message>,
    {
      duration,
      placement,
    },
  );
};

Alert.info = (message, duration?, onClose?) => Alert(message, 'info', duration, 'topCenter', onClose);
Alert.success = (message, duration?, onClose?) => Alert(message, 'success', duration, 'topCenter', onClose);
Alert.warning = (message, duration?, onClose?) => Alert(message, 'warning', duration, 'topCenter', onClose);
Alert.error = (message, duration?, onClose?) => Alert(message, 'error', duration, 'topCenter', onClose);

Alert.remove = (key: string) => {
  if (globalToaster) {
    globalToaster.remove(key);
  }
};

Alert.clear = () => {
  if (globalToaster) {
    globalToaster.clear();
  }
};
