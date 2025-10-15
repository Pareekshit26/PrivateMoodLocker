import { Text, TextInput, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { NameScreenProps } from '../types/NavigationTypes';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormButton from '../components/Button';
import { useForm } from '../context/FormContext';
import { styles } from '../components/styles';
import Header from '../components/Header';

const NameScreen = ({ navigation }: NameScreenProps) => {
  const { data, updateField } = useForm();

  const [name, setName] = useState<string>(data.name);
  const [error, setError] = useState<string>('');
  const [showError, setShowError] = useState<boolean>(false);

  useEffect(() => {
    if (name === '') {
      setError(validateName(name));
    } else {
      setError('');
    }
  }, [name]);

  const validateName = (text: string) => {
    const trimmed = text.trim();
    if (trimmed.length <= 2 || trimmed.length > 40) {
      return 'Name must be 2–40 characters long.';
    }
    if (!/^[A-Za-z ]+$/.test(trimmed)) {
      return 'Only alphabetic characters and spaces allowed.';
    }
    return '';
  };

  const handleNext = () => {
    const err = validateName(name);
    setError(err);
    setShowError(true);
    if (err) return;
    updateField({ name: name.trim() });
    navigation.navigate('Age');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Header title='Name' showBack={false} />
        <Text style={styles.label}>What's your name?</Text>
        <TextInput
          value={name}
          onChangeText={text => setName(text)}
          placeholder="Enter your name"
          autoFocus
          style={styles.input}
        />
        {showError && error !== '' && <Text style={styles.error}>{error}</Text>}
      </View>

      <View>
        <FormButton
          title="Next"
          onPress={handleNext}
          disabled={name.trim() === '' || !!error}
        />
      </View>
    </SafeAreaView>
  );
};

export default NameScreen;
