import React from 'react';
import {
  View,
  FlatList,
  Image,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Text,
} from 'react-native';
import { CapturedImage } from '../types/capture.types';

interface CaptureGalleryProps {
  images: CapturedImage[];
  onRetry: (id: string, uri: string) => void;
  onRemove: (id: string) => void;
}

const STATUS_ICON: Record<string, string> = {
  uploading: '',
  success: '✓',
  error: '✕',
  idle: '',
};

export function CaptureGallery({ images, onRetry, onRemove }: CaptureGalleryProps) {
  if (images.length === 0) return null;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.counter}>{images.length} acta{images.length !== 1 ? 's' : ''} capturada{images.length !== 1 ? 's' : ''}</Text>
      <FlatList
        data={images}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={styles.thumbnailWrapper}
            onLongPress={() => onRemove(item.id)}
            onPress={() => item.status === 'error' && onRetry(item.id, item.uri)}
          >
            <Image source={{ uri: item.uri }} style={styles.thumbnail} resizeMode="cover" />

            {/* Overlay by status */}
            {item.status === 'uploading' && (
              <View style={[styles.overlay, styles.overlayUploading]}>
                <ActivityIndicator color="#ffffff" size="small" />
              </View>
            )}
            {item.status === 'success' && (
              <View style={[styles.badge, styles.badgeSuccess]}>
                <Text style={styles.badgeText}>{STATUS_ICON.success}</Text>
              </View>
            )}
            {item.status === 'error' && (
              <View style={[styles.overlay, styles.overlayError]}>
                <Text style={styles.errorIcon}>{STATUS_ICON.error}</Text>
                <Text style={styles.retryText}>Reintentar</Text>
              </View>
            )}
          </Pressable>
        )}
      />
      <Text style={styles.hint}>Mantén presionado para eliminar • Toca error para reintentar</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 12,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  counter: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    marginBottom: 8,
    opacity: 0.8,
  },
  list: {
    paddingHorizontal: 12,
    gap: 8,
  },
  thumbnailWrapper: {
    width: 72,
    height: 96,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.17)',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlayUploading: {
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  overlayError: {
    backgroundColor: 'rgba(200,30,30,0.75)',
  },
  badge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeSuccess: {
    backgroundColor: '#22c55e',
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  errorIcon: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  retryText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '600',
    marginTop: 2,
  },
  hint: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 10,
    paddingHorizontal: 16,
    marginTop: 8,
  },
});
