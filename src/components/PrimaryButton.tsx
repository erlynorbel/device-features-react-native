import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { useAppColors } from '../hooks/useAppColors';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'danger' | 'secondary';
}

export default function PrimaryButton({
  title,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
}: PrimaryButtonProps) {
  const colors = useAppColors();

  const backgroundColor =
    variant === 'danger' ? colors.danger : variant === 'secondary' ? colors.card : colors.primary;
  const textColor = variant === 'secondary' ? colors.text : colors.buttonText;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor,
          opacity: disabled || loading ? 0.55 : pressed ? 0.85 : 1,
          borderColor: variant === 'secondary' ? colors.border : backgroundColor,
        },
      ]}
    >
      {loading ? <ActivityIndicator /> : <Text style={[styles.text, { color: textColor }]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderWidth: 1,
  },
  text: {
    fontSize: 15,
    fontWeight: '700',
  },
});
