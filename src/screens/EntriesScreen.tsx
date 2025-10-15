import React, { FC, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { getEntries } from '../utils/Storage';
import { FormData } from '../types/MainTypes';
import { EntriesScreenProps } from '../types/NavigationTypes';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormButton from '../components/Button';
import Header from '../components/Header';

const EntriesScreen: FC<EntriesScreenProps> = ({ navigation }) => {
  const [entries, setEntries] = useState<FormData[]>([]);

  useEffect(() => {
    const loadEntries = async () => {
      const stored = await getEntries();
      setEntries(stored.slice(-5).reverse());
    };
    loadEntries();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Header title="Saved Entries" showBack={false} />
        <FlatList
          data={entries}
          keyExtractor={(_, i) => i.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text>Name: {item.name}</Text>
              <Text>Age: {item.age}</Text>
              <Text>
                Mood: {item.mood?.emoji} {item.mood?.label},
              </Text>
              <Text>Intensity: {item.intensity}</Text>
            </View>
          )}
          ListEmptyComponent={<Text>No entries saved yet.</Text>}
        />
      </View>
      <FormButton
        title="New Entry"
        onPress={() => navigation.navigate('Name')}
      />
    </SafeAreaView>
  );
};

export default EntriesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  item: {
    backgroundColor: '#aaa9',
    padding: 12,
    marginBottom: 10,
    borderRadius: 6,
  },
});
