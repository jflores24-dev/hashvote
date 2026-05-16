import React from 'react';
import { View, StyleSheet, FlatList, StatusBar } from 'react-native';
import { Text, FAB } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ActaCard } from '../components/ActaCard';
import { ActaSummaryStrip } from '../components/ActaSummaryStrip';
import { useCaptureContext } from '../context/CaptureContext';
import { colors } from '../constants/colors';

export default function HomeScreen() {
  const { images, removeImage, retryUpload } = useCaptureContext();

  const successCount = images.filter((i) => i.status === 'success').length;
  const errorCount = images.filter((i) => i.status === 'error').length;

  const handleRetry = (id: string, uri: string) => {
    retryUpload(id, uri);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.bgBase} />
      <SafeAreaView style={styles.safe}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.headerBadge}>
              <Text variant="labelSmall" style={styles.headerBadgeText}>IEE CHIHUAHUA · PREP 2025</Text>
            </View>
          </View>
          <View style={styles.headerBottom}>
            <Text variant="displaySmall" style={styles.headerTitle}>Actas</Text>
            <View style={styles.headerStatBlock}>
              <Text variant="displaySmall" style={styles.statNumber}>{successCount}</Text>
              <Text variant="labelSmall" style={styles.statLabel}>procesadas</Text>
            </View>
          </View>
        </View>

        {/* Summary */}
        <ActaSummaryStrip
          total={images.length}
          success={successCount}
          error={errorCount}
        />

        {/* List */}
        <FlatList
          data={images}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <ActaCard
              item={item}
              onRetry={handleRetry}
              onRemove={removeImage}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <View style={styles.emptyIconWrapper}>
                <Text style={styles.emptyIcon}>📋</Text>
              </View>
              <Text variant="titleMedium" style={styles.emptyText}>Sin actas capturadas</Text>
              <Text variant="bodyMedium" style={styles.emptySubtext}>
                Toca el botón para comenzar a capturar
              </Text>
            </View>
          }
        />

        {/* FAB */}
        <FAB
          icon="camera"
          label="Capturar acta"
          style={styles.fab}
          color="#ffffff"
          onPress={() => router.push('/camera')}
        />

      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bgBase },
  safe: { flex: 1 },

  // Header
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
    gap: 10,
  },
  headerTop: { flexDirection: 'row' },
  headerBadge: {
    backgroundColor: colors.accentSurface,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  headerBadgeText: {
    color: colors.accentLight,
    letterSpacing: 1,
    fontWeight: '700',
  },
  headerBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  headerTitle: {
    color: colors.textPrimary,
    fontWeight: '800',
    letterSpacing: -1,
  },
  headerStatBlock: { alignItems: 'flex-end' },
  statNumber: {
    color: colors.accent,
    fontWeight: '800',
    lineHeight: 38,
  },
  statLabel: { color: colors.textMuted, letterSpacing: 0.5 },

  // List
  list: { paddingHorizontal: 20, paddingBottom: 110, gap: 12 },

  // Empty
  emptyState: { alignItems: 'center', paddingTop: 80, gap: 12 },
  emptyIconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.accentSurface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyIcon: { fontSize: 32 },
  emptyText: { color: colors.textPrimary, fontWeight: '700' },
  emptySubtext: { color: colors.textMuted, textAlign: 'center', paddingHorizontal: 40 },

  // FAB
  fab: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    backgroundColor: colors.accent,
    borderRadius: 16,
  },
});