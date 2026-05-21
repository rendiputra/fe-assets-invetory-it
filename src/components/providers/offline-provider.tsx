"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface OfflineContextType {
  isOnline: boolean;
  pendingActions: number;
  setPendingActions: (count: number) => void;
}

const OfflineContext = createContext<OfflineContextType>({
  isOnline: true,
  pendingActions: 0,
  setPendingActions: () => {},
});

export function OfflineProvider({ children }: { children: ReactNode }) {
  const [isOnline, setIsOnline] = useState(true);
  const [pendingActions, setPendingActions] = useState(0);

  useEffect(() => {
    // Check initial state
    setIsOnline(navigator.onLine);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return (
    <OfflineContext.Provider value={{ isOnline, pendingActions, setPendingActions }}>
      {children}
      {!isOnline && (
        <div className="fixed top-0 inset-x-0 bg-yellow-500 text-black text-center py-2 text-sm z-50">
          Anda sedang offline. Perubahan akan disinkronkan saat koneksi kembali.
        </div>
      )}
    </OfflineContext.Provider>
  );
}

export function useOffline() {
  return useContext(OfflineContext);
}