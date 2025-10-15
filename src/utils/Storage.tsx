import AsyncStorage from '@react-native-async-storage/async-storage';
import { FormData } from '../types/MainTypes';
import { encryptPayload, decryptPayload } from './Crypto';

const STORAGE_KEY = 'mood_entries_secure';
const USE_ENCRYPTION = true;

async function saveEntry(entry: FormData) {
  const existing = await AsyncStorage.getItem(STORAGE_KEY);
  const entries: any[] = existing ? JSON.parse(existing) : [];

  if (USE_ENCRYPTION) {
    const json = JSON.stringify(entry);
    const encrypted = await encryptPayload(json);
    console.log('ee', encrypted);
    entries.push(encrypted);
  } else {
    entries.push(entry);
  }

  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

async function getEntries(): Promise<FormData[]> {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  if (!stored) return [];

  const records = JSON.parse(stored);

  if (!USE_ENCRYPTION) {
    return records as FormData[];
  }

  const result: FormData[] = [];

  for (const record of records) {
    try {
      const decrypted = await decryptPayload(record);
      const parsed = JSON.parse(decrypted) as FormData;
      result.push(parsed);
    } catch (err) {
      console.warn('Skipping corrupted entry:', err);
    }
  }

  return result;
}

export { saveEntry, getEntries };
