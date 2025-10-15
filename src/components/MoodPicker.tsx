import React, { FC } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MoodPickerProps } from '../types/ComponentTypes';

const MoodPicker: FC<MoodPickerProps> = ({ options, selected, onSelect }) => {
  return (
    <View style={styles.container} accessibilityRole="radiogroup">
      {options.map(option => {
        const isSelected = selected?.value === option.value;
        return (
          <TouchableOpacity
            key={option.value}
            style={[styles.option, isSelected && styles.selected]}
            onPress={() => onSelect({ mood: option })}
            accessible
            accessibilityRole="radio"
            accessibilityState={{ selected: isSelected }}
            accessibilityLabel={`${option.emoji} ${option.label}`}
          >
            <Text style={styles.emoji}>{option.emoji}</Text>
            <Text style={styles.label}>{option.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default MoodPicker;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
  },
  option: {
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    width: 80,
  },
  selected: {
    backgroundColor: '#d0f0c0',
    borderColor: '#4caf50',
  },
  emoji: {
    fontSize: 30,
  },
  label: {
    marginTop: 4,
    fontSize: 14,
  },
});
