// src/state/AppStore.tsx
//what is this exactly ?
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type Role = "Viewer" | "Partner" | "Admin";

export type Item = {
  id: string;
  name: string;
  partNumber: string;
  site: string;
  storeroom: string;
  balance: number;
};

export type PR = {
  id: string;
  mode: "existing" | "new";
  status: "New Request";
  itemId?: string;

  newItem?: {
    partNumber: string;
    description: string;
    site: string 
    storeroom: string;
  };
  qty: number;
  needBy: string;
  notes?: string;
  createdAt: string;
  createdBy: string;
};

export type Session = { email: string; role: Role };

type AppStoreValue = {
  session: Session;
  setSession: (s: Session) => void;

  items: Item[];
  setItems: React.Dispatch<React.SetStateAction<Item[]>>;

  prs: PR[];
  setPrs: React.Dispatch<React.SetStateAction<PR[]>>;

  prDrawerOpen: boolean;
  setPrDrawerOpen: (b: boolean) => void;

  prFormMode: "existing" | "new" ;
  setPrFormMode: (m: "existing" | "new") => void;
};

const AppStoreCtx = createContext<AppStoreValue | null>(null);

const INITIAL_ITEMS: Item[] = [
  { id: "itm-1001", name: "Hydraulic Hose", partNumber: "HH-16-90", site: "Beirut", storeroom: "Main", balance: 10 },
  { id: "itm-1002", name: "Brake Pad Set", partNumber: "BP-TRK-12", site: "Beirut", storeroom: "A1", balance: 6 },
];

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session>({ email: "user@example.com", role: "Partner" });
  const [items, setItems] = useState<Item[]>(INITIAL_ITEMS);
  const [prs, setPrs] = useState<PR[]>([]);
  const [prDrawerOpen, setPrDrawerOpen] = useState(false);
  const [prFormMode, setPrFormMode ] = useState<"existing" | "new">("existing");

  const value = useMemo<AppStoreValue>(
    () => ({
      session,
      setSession,
      items,
      setItems,
      prs,
      setPrs,
      prDrawerOpen,
      setPrDrawerOpen,
      prFormMode, setPrFormMode,
    }),
    [session, items, prs, prDrawerOpen, prFormMode]
  );

  return <AppStoreCtx.Provider value={value}>{children}</AppStoreCtx.Provider>;
}

export function useAppStore() {
  const ctx = useContext(AppStoreCtx);
  if (!ctx) throw new Error("useAppStore must be used within AppStoreProvider");
  return ctx;
}
