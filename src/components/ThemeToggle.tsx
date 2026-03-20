import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { useTheme } from '../context/ThemeContext';
import { useAppColors } from '../hooks/useAppColors';

export default function ThemeToggle() {
  const colors = useAppColors();
  const { theme, toggleTheme } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        void toggleTheme();
      }}
      style={[styles.button, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <Text style={[styles.text, { color: colors.text }]}>
        {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
  },
});
