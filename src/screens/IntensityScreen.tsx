import React, { FC } from 'react';
import { View, Text } from 'react-native';
import Slider from '@react-native-community/slider';
import { useForm } from '../context/FormContext';
import { IntensityScreenProps } from '../types/NavigationTypes';
import { styles } from '../components/styles';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormButton from '../components/Button';
import Header from '../components/Header';

const IntensityScreen: FC<IntensityScreenProps> = ({ navigation }) => {
  const { data, updateField } = useForm();

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Header title="Intensity" />
        <Text style={styles.label}>Intensity: {data.intensity}/10</Text>
        <Slider
          minimumValue={0}
          maximumValue={10}
          step={1}
          value={data.intensity}
          onValueChange={val => updateField({ intensity: val })}
          style={{ width: '100%', height: 40 }}
        />
      </View>
      <View>
        <FormButton
          title="Next"
          onPress={() => navigation.navigate('Review')}
        />
      </View>
    </SafeAreaView>
  );
};

export default IntensityScreen;
