import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text, Surface, Divider } from 'react-native-paper';

import { CapturedImage } from '../types/capture.types';
import { PARTY_COLORS } from '../constants/parties';
import { colors } from '../constants/colors';
import { formatTime } from '../utils/formatTime';

interface ActaCardProps {
    item: CapturedImage;
    onRetry?: (id: string, uri: string) => void;
    onRemove?: (id: string) => void;
}

export function ActaCard({ item, onRetry, onRemove }: ActaCardProps) {
    const ocr = item.ocrResult;

    const statusColor =
        item.status === 'success'
            ? colors.success
            : item.status === 'uploading'
                ? colors.warning
                : item.status === 'capturing'
                    ? colors.warning
                    : item.status === 'idle'
                        ? colors.textMuted
                        : colors.error;

    const statusLabel =
        item.status === 'success'
            ? 'Procesada'
            : item.status === 'uploading'
                ? 'Enviando…'
                : item.status === 'capturing'
                    ? 'Capturando…'
                    : item.status === 'idle'
                        ? 'Pendiente'
                        : 'Error';

    const statusSurface =
        item.status === 'success'
            ? colors.successSurface
            : item.status === 'uploading' || item.status === 'capturing'
                ? colors.warningSurface
                : item.status === 'idle'
                    ? colors.bgCardAlt
                    : colors.errorSurface;

    const partyResults = ocr
        ? [
            {
                label: 'PAN',
                votes: ocr.pan,
                color: PARTY_COLORS.PAN ?? '#003B8E',
            },
            {
                label: 'PRI',
                votes: ocr.pri,
                color: PARTY_COLORS.PRI ?? '#006847',
            },
            {
                label: 'PRD',
                votes: ocr.prd,
                color: PARTY_COLORS.PRD ?? '#FFCD00',
            },
            {
                label: 'VERDE',
                votes: ocr.verde,
                color: PARTY_COLORS.VERDE ?? '#22c55e',
            },
            {
                label: 'MORENA',
                votes: ocr.morena,
                color: PARTY_COLORS.MORENA ?? '#8B1A1A',
            },
            {
                label: 'MC',
                votes: ocr.movimientoCiudadano,
                color: PARTY_COLORS.MC ?? '#F7931E',
            },
        ]
        : [];

    const visibleVoteSegments = partyResults.filter((party) => party.votes > 0);

    return (
        <Surface style={styles.card} elevation={0}>
            {/* Header */}
            <View style={styles.cardHeader}>
                <View style={styles.cardHeaderLeft}>
                    <View style={[styles.statusBadge, { backgroundColor: statusSurface }]}>
                        <View style={[styles.statusDot, { backgroundColor: statusColor }]} />

                        <Text
                            variant="labelSmall"
                            style={[styles.statusLabel, { color: statusColor }]}
                        >
                            {statusLabel}
                        </Text>
                    </View>
                </View>

                <Text variant="labelSmall" style={styles.cardTime}>
                    {formatTime(item.timestamp)}
                </Text>
            </View>

            {/* Municipio */}
            <Text variant="titleLarge" style={styles.cardMunicipio}>
                {ocr?.municipio || 'Acta sin procesar'}
            </Text>

            {/* Sección / Casilla */}
            {ocr?.seccion || ocr?.casilla ? (
                <View style={styles.metaRow}>
                    {ocr?.seccion ? (
                        <View style={styles.metaChip}>
                            <Text variant="labelSmall" style={styles.metaText}>
                                Sección {ocr.seccion}
                            </Text>
                        </View>
                    ) : null}

                    {ocr?.casilla ? (
                        <View style={styles.metaChip}>
                            <Text variant="labelSmall" style={styles.metaText}>
                                Casilla {ocr.casilla}
                            </Text>
                        </View>
                    ) : null}
                </View>
            ) : null}

            {/* Uploading state */}
            {item.status === 'uploading' ? (
                <Text variant="bodySmall" style={styles.uploadingText}>
                    Procesando con OCR…
                </Text>
            ) : null}

            {/* Success state */}
            {item.status === 'success' && ocr ? (
                <>
                    {item.isValid === false ? (
                        <View style={styles.warningBadge}>
                            <Text variant="labelSmall" style={styles.warningText}>
                                ⚠ Total no coincide
                            </Text>
                        </View>
                    ) : null}

                    <Divider style={styles.divider} />

                    {/* Vote bar */}
                    {visibleVoteSegments.length > 0 ? (
                        <View style={styles.voteBar}>
                            {visibleVoteSegments.map((party) => (
                                <View
                                    key={party.label}
                                    style={[
                                        styles.voteSegment,
                                        {
                                            flex: party.votes,
                                            backgroundColor: party.color,
                                        },
                                    ]}
                                />
                            ))}
                        </View>
                    ) : null}

                    {/* Party chips */}
                    <View style={styles.partyRow}>
                        {partyResults.map((party) => (
                            <View key={party.label} style={styles.partyChip}>
                                <View
                                    style={[
                                        styles.partyDot,
                                        {
                                            backgroundColor: party.color,
                                        },
                                    ]}
                                />

                                <Text variant="labelSmall" style={styles.partyName}>
                                    {party.label}
                                </Text>

                                <Text variant="labelMedium" style={styles.partyVotes}>
                                    {party.votes}
                                </Text>
                            </View>
                        ))}
                    </View>

                    <Divider style={styles.divider} />

                    {/* Footer */}
                    <View style={styles.cardFooter}>
                        <View style={styles.footerStat}>
                            <Text variant="labelSmall" style={styles.footerLabel}>
                                Total votos
                            </Text>

                            <Text variant="titleMedium" style={styles.footerValue}>
                                {ocr.total}
                            </Text>
                        </View>

                        <View style={styles.footerStat}>
                            <Text variant="labelSmall" style={styles.footerLabel}>
                                Nulos
                            </Text>

                            <Text variant="titleMedium" style={styles.footerValue}>
                                {ocr.nulos}
                            </Text>
                        </View>

                        <View style={styles.footerStat}>
                            <Text variant="labelSmall" style={styles.footerLabel}>
                                No registrados
                            </Text>

                            <Text variant="titleMedium" style={styles.footerValue}>
                                {ocr.noRegistrados}
                            </Text>
                        </View>

                        {onRemove ? (
                            <Pressable onPress={() => onRemove(item.id)} style={styles.removeBtn}>
                                <Text variant="labelSmall" style={styles.removeBtnText}>
                                    Eliminar
                                </Text>
                            </Pressable>
                        ) : null}
                    </View>
                </>
            ) : null}

            {/* Error state */}
            {item.status === 'error' ? (
                <View style={styles.errorRow}>
                    <Text variant="bodySmall" style={styles.errorText}>
                        {item.errorMessage ?? 'No se pudo procesar el acta'}
                    </Text>

                    <Pressable
                        onPress={() => onRetry?.(item.id, item.uri)}
                        style={styles.retryBtn}
                    >
                        <Text variant="labelMedium" style={styles.retryBtnText}>
                            Reintentar
                        </Text>
                    </Pressable>
                </View>
            ) : null}
        </Surface>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.bgCard,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.border,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    cardHeaderLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    statusLabel: {
        fontWeight: '600',
        fontSize: 11,
    },
    cardTime: {
        color: colors.textMuted,
    },
    cardMunicipio: {
        color: colors.textPrimary,
        fontWeight: '700',
        marginBottom: 8,
    },
    metaRow: {
        flexDirection: 'row',
        gap: 6,
        marginBottom: 4,
        flexWrap: 'wrap',
    },
    metaChip: {
        backgroundColor: colors.accentSurface,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 6,
    },
    metaText: {
        color: colors.accentLight,
        fontWeight: '600',
    },
    uploadingText: {
        color: colors.warning,
        marginTop: 8,
    },
    warningBadge: {
        alignSelf: 'flex-start',
        backgroundColor: colors.warningSurface,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#fbbf24',
        marginTop: 8,
        marginBottom: 4,
    },
    warningText: {
        color: colors.warning,
        fontWeight: '700',
    },
    divider: {
        backgroundColor: colors.border,
        marginVertical: 12,
    },
    voteBar: {
        flexDirection: 'row',
        height: 6,
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 12,
        gap: 2,
    },
    voteSegment: {
        borderRadius: 4,
    },
    partyRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
    },
    partyChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.bgCardAlt,
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 8,
        gap: 5,
        borderWidth: 1,
        borderColor: colors.border,
    },
    partyDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
    },
    partyName: {
        color: colors.textSecondary,
        fontWeight: '600',
    },
    partyVotes: {
        color: colors.textPrimary,
        fontWeight: '700',
    },
    cardFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        flexWrap: 'wrap',
    },
    footerStat: {
        gap: 1,
    },
    footerLabel: {
        color: colors.textMuted,
    },
    footerValue: {
        color: colors.textPrimary,
        fontWeight: '700',
    },
    removeBtn: {
        marginLeft: 'auto',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
    },
    removeBtnText: {
        color: colors.textMuted,
    },
    errorRow: {
        marginTop: 10,
        gap: 10,
    },
    errorText: {
        color: colors.error,
    },
    retryBtn: {
        alignSelf: 'flex-start',
        backgroundColor: colors.errorSurface,
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#fca5a5',
    },
    retryBtnText: {
        color: colors.error,
        fontWeight: '600',
    },
});