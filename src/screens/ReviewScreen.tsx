import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Toast from 'react-native-toast-message';
import { useForm } from '../context/FormContext';
import { saveEntry } from '../utils/Storage';
import { ReviewScreenProps } from '../types/NavigationTypes';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import FormButton from '../components/Button';

const ReviewScreen = ({ navigation }: ReviewScreenProps) => {
  const { data, resetForm } = useForm();

  const handleSave = async () => {
    await saveEntry(data);
    Toast.show({
      type: 'success',
      text1: 'Success!',
      text2: 'Your operation was successful.',
    });
    resetForm();
    navigation.navigate('Entries');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Header title="Reveiw" />
        <View style={styles.card}>
          <Text style={styles.item}>Name: {data.name}</Text>
          <Text style={styles.item}>Age: {data.age}</Text>
          <Text style={styles.item}>
            Mood: {data.mood?.emoji} {data.mood?.label} ({data.mood?.value})
          </Text>
          <Text style={styles.item}>Intensity: {data.intensity}/10</Text>
        </View>
      </View>
      <View style={{ gap: 10 }}>
        <FormButton title="Edit" onPress={() => navigation.navigate('Name')} />
        <FormButton title="Save Entry" onPress={handleSave} />
      </View>
    </SafeAreaView>
  );
};

export default ReviewScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#f4f4f4',
    borderRadius: 8,
    paddingVertical: 16,
    marginBottom: 30,
  },
  item: {
    fontSize: 18,
    marginBottom: 10,
  },
});
