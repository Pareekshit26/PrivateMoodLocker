import React from 'react';
import { View, Text } from 'react-native';
import { useForm } from '../context/FormContext';
import { moodOptions } from '../utils/Constants';
import MoodPicker from '../components/MoodPicker';
import { MoodScreenProps } from '../types/NavigationTypes';
import { styles } from '../components/styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormButton from '../components/Button';
import Header from '../components/Header';

function MoodScreen({ navigation }: MoodScreenProps) {
  const { data, updateField } = useForm();

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Header title='Mood'/>
        <Text style={styles.label}>Pick your mood</Text>
        <MoodPicker
          options={moodOptions}
          selected={data.mood}
          onSelect={updateField}
        />
      </View>
      <View>
        <FormButton
          title="Next"
          onPress={() => navigation.navigate('Intensity')}
          disabled={!data.mood}
        />
      </View>
    </SafeAreaView>
  );
}

export default MoodScreen;
