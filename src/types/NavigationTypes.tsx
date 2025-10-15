import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Name: undefined;
  Age: undefined;
  Mood: undefined;
  Intensity: undefined;
  Review: undefined;
  Entries: undefined;
};

export type NameScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Name'
>;

export type AgeScreenProps = NativeStackScreenProps<RootStackParamList, 'Age'>;

export type MoodScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Mood'
>;

export type IntensityScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Intensity'
>;

export type ReviewScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Review'
>;

export type EntriesScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Entries'
>;
