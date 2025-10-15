import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import AppNavigator from './src/navigation/AppNavigator';
import { FormProvider } from './src/context/FormContext';

const App = () => {
  return (
    <NavigationContainer>
      <FormProvider>
        <AppNavigator />
      </FormProvider>
    </NavigationContainer>
  );
};

export default App;
