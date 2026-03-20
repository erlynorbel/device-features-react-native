import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { TravelEntry } from '../types/entry';
import { useAppColors } from '../hooks/useAppColors';
import PrimaryButton from './PrimaryButton';

interface EntryCardProps {
  entry: TravelEntry;
  onRemove: (id: string) => void;
}

export default function EntryCard({ entry, onRemove }: EntryCardProps) {
  const colors = useAppColors();

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}> 
      <Image source={{ uri: entry.imageUri }} style={styles.image} />
      <Text style={[styles.address, { color: colors.text }]}>{entry.address}</Text>
      <Text style={[styles.date, { color: colors.subtext }]}>
        {new Date(entry.createdAt).toLocaleString()}
      </Text>
      <PrimaryButton title="Remove" onPress={() => onRemove(entry.id)} variant="danger" />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 10,
    marginBottom: 14,
  },
  image: {
    width: '100%',
    height: 240,
    borderRadius: 12,
  },
  address: {
    fontSize: 16,
    fontWeight: '700',
  },
  date: {
    fontSize: 13,
  },
});
