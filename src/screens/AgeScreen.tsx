import { Text, TextInput, View } from 'react-native';
import React, { FC, useState } from 'react';
import { AgeScreenProps } from '../types/NavigationTypes';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormButton from '../components/Button';
import { useForm } from '../context/FormContext';
import { styles } from '../components/styles';
import Header from '../components/Header';

const AgeScreen: FC<AgeScreenProps> = ({ navigation }) => {
  const { data, updateField } = useForm();

  const [age, setAge] = useState<string>(data.age ? String(data.age) : '');
  const [error, setError] = useState<string>('');
  const [showError, setShowError] = useState<boolean>(false);

  const validateAge = (val: string) => {
    if (!val) return 'Age is required.';
    if (!/^\d+$/.test(val)) return 'Age must be a number.';
    const num = parseInt(val, 10);
    if (num < 18 || num > 100) return 'Age must be between 18 and 100.';
    return '';
  };

  const handleNext = () => {
    const err = validateAge(age);
    setShowError(true);
    setError(err);
    if (err) return;
    updateField({ age: parseInt(age, 10) });
    navigation.navigate('Mood');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Header title="Age" />

        <Text style={styles.label}>What's your age?</Text>
        <TextInput
          value={age}
          onChangeText={text => {
            setAge(text);
            if (showError) {
              setError(validateAge(text));
            }
          }}
          placeholder="Enter your age"
          keyboardType="numeric"
          autoFocus
          style={styles.input}
        />
        {showError && error !== '' && <Text style={styles.error}>{error}</Text>}
      </View>

      <View>
        <FormButton
          title="Next"
          onPress={handleNext}
          disabled={age.trim() === ''}
        />
      </View>
    </SafeAreaView>
  );
};

export default AgeScreen;
