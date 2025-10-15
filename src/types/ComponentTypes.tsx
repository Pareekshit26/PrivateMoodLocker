import { GestureResponderEvent } from 'react-native';
import { MoodOption } from './MainTypes';

export type FormButtonProps = {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  disabled?: boolean;
};

export interface HeaderProps {
  title: string;
  showBack?: boolean;
}

export type MoodPickerProps = {
  options: MoodOption[];
  selected: MoodOption | null;
  onSelect: (field: { mood: MoodOption }) => void;
};
