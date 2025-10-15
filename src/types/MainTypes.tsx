export interface FormData {
  name: string;
  age: number;
  mood: MoodOption | null;
  intensity: number;
}

export type MoodOption = {
  emoji: string;
  label: string;
  value: number;
};

export type FormContextType = {
  data: FormData;
  updateField: (field: Partial<FormData>) => void;
  resetForm: () => void;
};

export interface EncryptedRecord {
  iv: string;
  ciphertext: string;
}
