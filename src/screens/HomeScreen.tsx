import React from 'react';
import { Alert, FlatList, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../types/navigation';
import { useEntries } from '../context/EntryContext';
import { useAppColors } from '../hooks/useAppColors';
import ThemeToggle from '../components/ThemeToggle';
import PrimaryButton from '../components/PrimaryButton';
import EntryCard from '../components/EntryCard';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const colors = useAppColors();
  const { entries, removeEntry } = useEntries();

  const handleRemove = (id: string) => {
    Alert.alert('Remove entry', 'Are you sure you want to remove this travel entry?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          void removeEntry(id);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}> 
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View style={styles.titleGroup}>
            <Text style={[styles.title, { color: colors.text }]}>My Travel Entries</Text>
            <Text style={[styles.subtitle, { color: colors.subtext }]}>Photos with detected address</Text>
          </View>
          <ThemeToggle />
        </View>

        <PrimaryButton title="Add Travel Entry" onPress={() => navigation.navigate('AddTravelEntry')} />

        {entries.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, { color: colors.subtext }]}>No Entries yet</Text>
          </View>
        ) : (
          <FlatList
            data={entries}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <EntryCard entry={item} onRemove={handleRemove} />}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 16,
  },
  headerRow: {
    gap: 12,
  },
  titleGroup: {
    gap: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: 24,
  },
});
