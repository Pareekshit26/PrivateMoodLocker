import { createContext, ReactNode, useContext, useState } from 'react';
import { FormContextType, FormData } from '../types/MainTypes';

const FormContext = createContext<FormContextType | undefined>(undefined);

const defaultData: FormData = {
  name: '',
  age: 0,
  mood: null,
  intensity: 0,
};

export const FormProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<FormData>(defaultData);

  const updateField = (field: Partial<FormData>) => {
    setData(prev => ({ ...prev, ...field }));
  };

  const resetForm = () => setData(defaultData);

  return (
    <FormContext.Provider value={{ data, updateField, resetForm }}>
      {children}
    </FormContext.Provider>
  );
};

export const useForm = (): FormContextType => {
  const context = useContext(FormContext);
  if (!context) throw new Error('useForm must be used inside FormProvider');
  return context;
};
