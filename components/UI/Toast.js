'use client';

import React, { createContext, useContext, useCallback, useState } from 'react';
import * as RadixToast from '@radix-ui/react-toast';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback(({ title = '', description = '', duration = 4000 } = {}) => {
    const id = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : Date.now().toString();
    setToasts((prev) => [...prev, { id, title, description, duration }]);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <RadixToast.Provider swipeDirection="right">
      <ToastContext.Provider value={{ showToast }}>
        {children}

        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
          {toasts.map((t) => (
            <RadixToast.Root
              key={t.id}
              open
              duration={t.duration}
              onOpenChange={(open) => {
                if (!open) removeToast(t.id);
              }}
              className="outline-none"
            >
              <div className="bg-white border border-ghost shadow-lg rounded-lg p-4 max-w-sm">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <RadixToast.Title className="font-bold text-sm">{t.title}</RadixToast.Title>
                    {t.description && (
                      <RadixToast.Description className="text-sm opacity-80">
                        {t.description}
                      </RadixToast.Description>
                    )}
                  </div>
                  <RadixToast.Close className="ml-4 text-sm opacity-70 hover:opacity-100">Close</RadixToast.Close>
                </div>
              </div>
            </RadixToast.Root>
          ))}

          <RadixToast.Viewport />
        </div>
      </ToastContext.Provider>
    </RadixToast.Provider>
  );
}

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
};
