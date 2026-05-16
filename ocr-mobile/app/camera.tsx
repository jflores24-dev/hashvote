import React from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Pressable,
  Text,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { useCapture } from '../hooks/useCapture';
import { CaptureButton } from '../components/CaptureButton';
import { CaptureGallery } from '../components/CaptureGallery';

const CORNER_SIZE = 24;
const CORNER_THICKNESS = 3;

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const { cameraRef, images, isCapturing, takePicture, retryUpload, removeImage } = useCapture();

  if (!permission) {
    return <View style={styles.centered} />;
  }

  if (!permission.granted) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.permissionText}>
          Se necesita acceso a la cámara para capturar actas.
        </Text>
        <Pressable style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Permitir acceso</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const successCount = images.filter((i) => i.status === 'success').length;
  const errorCount = images.filter((i) => i.status === 'error').length;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      {/* Camera fullscreen */}
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing="back"
        flash="auto"
      />

      {/* All UI overlaid with absolute positioning */}
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        <SafeAreaView style={styles.safe} pointerEvents="box-none">

          {/* Top HUD */}
          <View style={styles.hud}>
            <Pressable onPress={() => router.back()} style={styles.backButton}>
              <Text style={styles.backButtonText}>‹</Text>
            </Pressable>

            <View style={styles.hudBadge}>
              <Text style={styles.hudLabel}>IEE · PREP OCR</Text>
            </View>

            <View style={styles.statsRow}>
              {successCount > 0 && (
                <View style={[styles.statChip, styles.statSuccess]}>
                  <Text style={styles.statText}>✓ {successCount}</Text>
                </View>
              )}
              {errorCount > 0 && (
                <View style={[styles.statChip, styles.statError]}>
                  <Text style={styles.statText}>✕ {errorCount}</Text>
                </View>
              )}
              {successCount === 0 && errorCount === 0 && (
                <View style={styles.statPlaceholder} />
              )}
            </View>
          </View>

          {/* Frame guide */}
          <View style={styles.frameGuide} pointerEvents="none">
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />
            <Text style={styles.frameHint}>Alinea el acta dentro del marco</Text>
          </View>

          {/* Bottom controls */}
          <View style={styles.bottomControls}>
            <CaptureGallery
              images={images}
              onRetry={retryUpload}
              onRemove={removeImage}
            />
            <View style={styles.captureRow}>
              <View style={styles.captureStatus}>
                <Text style={styles.statusText}>
                  {isCapturing ? 'Capturando…' : images.length === 0 ? 'Toma la primera acta' : 'Toma otra acta'}
                </Text>
              </View>
              <CaptureButton onPress={takePicture} disabled={isCapturing} />
              <View style={styles.captureStatus} />
            </View>
          </View>

        </SafeAreaView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  safe: {
    flex: 1,
    justifyContent: 'space-between',
  },
  centered: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  permissionText: {
    color: '#ffffff',
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  permissionButton: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
  },
  permissionButtonText: {
    color: '#000000',
    fontWeight: '700',
    fontSize: 15,
  },

  // HUD
  hud: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  backButtonText: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
    lineHeight: 24,
  },
  hudBadge: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  hudLabel: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 6,
    minWidth: 36,
    justifyContent: 'flex-end',
  },
  statPlaceholder: { width: 36 },
  statChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statSuccess: { backgroundColor: 'rgba(34,197,94,0.85)' },
  statError: { backgroundColor: 'rgba(220,38,38,0.85)' },
  statText: { color: '#fff', fontSize: 12, fontWeight: '700' },

  // Frame guide
  frameGuide: {
    position: 'absolute',
    top: '18%',
    left: '6%',
    right: '6%',
    bottom: '28%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 8,
  },
  corner: {
    position: 'absolute',
    width: CORNER_SIZE,
    height: CORNER_SIZE,
    borderColor: 'rgba(255,255,255,0.75)',
  },
  cornerTL: {
    top: 0, left: 0,
    borderTopWidth: CORNER_THICKNESS,
    borderLeftWidth: CORNER_THICKNESS,
    borderTopLeftRadius: 4,
  },
  cornerTR: {
    top: 0, right: 0,
    borderTopWidth: CORNER_THICKNESS,
    borderRightWidth: CORNER_THICKNESS,
    borderTopRightRadius: 4,
  },
  cornerBL: {
    bottom: 24, left: 0,
    borderBottomWidth: CORNER_THICKNESS,
    borderLeftWidth: CORNER_THICKNESS,
    borderBottomLeftRadius: 4,
  },
  cornerBR: {
    bottom: 24, right: 0,
    borderBottomWidth: CORNER_THICKNESS,
    borderRightWidth: CORNER_THICKNESS,
    borderBottomRightRadius: 4,
  },
  frameHint: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 11,
    letterSpacing: 0.3,
  },

  // Bottom controls
  bottomControls: {
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingBottom: 8,
  },
  captureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
    paddingTop: 16,
    paddingBottom: 24,
  },
  captureStatus: { flex: 1 },
  statusText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 12,
    textAlign: 'center',
  },
});