import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Surface } from 'react-native-paper';
import { colors } from '../constants/colors';

interface ActaSummaryStripProps {
  total: number;
  success: number;
  error: number;
}

export function ActaSummaryStrip({ total, success, error }: ActaSummaryStripProps) {
  return (
    <Surface style={styles.strip} elevation={0}>
      <View style={styles.item}>
        <Text variant="headlineMedium" style={styles.num}>{total}</Text>
        <Text variant="labelSmall" style={styles.label}>Capturadas</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.item}>
        <Text variant="headlineMedium" style={[styles.num, styles.numSuccess]}>{success}</Text>
        <Text variant="labelSmall" style={styles.label}>Exitosas</Text>
      </View>
      <View style={styles.divider} />
      <View style={styles.item}>
        <Text variant="headlineMedium" style={[styles.num, styles.numError]}>{error}</Text>
        <Text variant="labelSmall" style={styles.label}>Con error</Text>
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  strip: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: colors.bgCard,
    borderRadius: 16,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  item: { flex: 1, alignItems: 'center', gap: 2 },
  divider: { width: 1, backgroundColor: colors.border, marginVertical: 8 },
  num: { color: colors.textPrimary, fontWeight: '700' },
  numSuccess: { color: colors.textPrimary },
  numError: { color: colors.textPrimary },
  label: { color: colors.textMuted, letterSpacing: 0.5 },
});