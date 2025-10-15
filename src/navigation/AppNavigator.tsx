import React, { FC } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/NavigationTypes';
import NameScreen from '../screens/NameScreen';
import AgeScreen from '../screens/AgeScreen';
import MoodScreen from '../screens/MoodScreen';
import IntensityScreen from '../screens/IntensityScreen';
import ReviewScreen from '../screens/ReviewScreen';
import EntriesScreen from '../screens/EntriesScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="Name"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="Name" component={NameScreen} />
      <Stack.Screen name="Age" component={AgeScreen} />
      <Stack.Screen name="Mood" component={MoodScreen} />
      <Stack.Screen name="Intensity" component={IntensityScreen} />
      <Stack.Screen name="Review" component={ReviewScreen} />
      <Stack.Screen name="Entries" component={EntriesScreen} />
    </Stack.Navigator>
  );
};

export default AppNavigator;
