import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { STORAGE_KEYS } from '../constants/storage';
import { TravelEntry } from '../types/entry';

interface EntryContextValue {
  entries: TravelEntry[];
  addEntry: (entry: TravelEntry) => Promise<void>;
  removeEntry: (id: string) => Promise<void>;
}

const EntryContext = createContext<EntryContextValue | undefined>(undefined);

export function EntryProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<TravelEntry[]>([]);

  useEffect(() => {
    const loadEntries = async () => {
      const rawEntries = await AsyncStorage.getItem(STORAGE_KEYS.entries);
      if (!rawEntries) return;

      try {
        const parsedEntries = JSON.parse(rawEntries) as TravelEntry[];
        setEntries(parsedEntries);
      } catch {
        setEntries([]);
      }
    };

    void loadEntries();
  }, []);

  const saveEntries = useCallback(async (updatedEntries: TravelEntry[]) => {
    setEntries(updatedEntries);
    await AsyncStorage.setItem(STORAGE_KEYS.entries, JSON.stringify(updatedEntries));
  }, []);

  const addEntry = useCallback(
    async (entry: TravelEntry) => {
      const updatedEntries = [entry, ...entries];
      await saveEntries(updatedEntries);
    },
    [entries, saveEntries],
  );

  const removeEntry = useCallback(
    async (id: string) => {
      const updatedEntries = entries.filter((entry) => entry.id !== id);
      await saveEntries(updatedEntries);
    },
    [entries, saveEntries],
  );

  const value = useMemo(
    () => ({
      entries,
      addEntry,
      removeEntry,
    }),
    [entries, addEntry, removeEntry],
  );

  return <EntryContext.Provider value={value}>{children}</EntryContext.Provider>;
}

export function useEntries() {
  const context = useContext(EntryContext);

  if (!context) {
    throw new Error('useEntries must be used inside EntryProvider');
  }

  return context;
}
