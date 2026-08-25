import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, vibeChipColors } from '../theme';

export default function UserDetailScreen({ profile, onBack }) {
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.photoWrap}>
          <View style={styles.photoPlaceholder}>
            <Text style={styles.photoInitial}>{profile.name[0]}</Text>
          </View>
          <View style={styles.topBar}>
            <TouchableOpacity onPress={onBack} style={styles.iconCircle}>
              <Ionicons name="arrow-back" size={20} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.topTitle}>User Detail</Text>
            <View style={{ width: 38 }} />
          </View>
          <View style={styles.photoOverlay}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>
                {profile.name}, {profile.age}
              </Text>
              <View style={styles.infoRow}>
                <Ionicons name="briefcase-outline" size={14} color={colors.textSecondary} />
                <Text style={styles.infoText}>{profile.job}</Text>
              </View>
              <View style={styles.infoRow}>
                <Ionicons name="location-outline" size={14} color={colors.textSecondary} />
                <Text style={styles.infoText}>{profile.location}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.iconCircle}>
              <Ionicons name="ellipsis-vertical" size={18} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <View style={styles.card}>
            <Text style={styles.bio}>{profile.bio}</Text>
          </View>
        </View>

        {profile.vibes?.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Vibe Check</Text>
            <View style={styles.chipWrap}>
              {profile.vibes.map((v, i) => (
                <View key={v} style={[styles.chip, { borderColor: vibeChipColors[i % vibeChipColors.length] }]}>
                  <Text style={styles.chipText}>{v.toUpperCase()}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {profile.prompts?.map((p, i) => (
          <View key={i} style={styles.promptCard}>
            <Text style={[styles.promptLabel, { color: p.color === 'purple' ? colors.purple : colors.pink }]}>
              {p.label}
            </Text>
            <Text style={styles.promptAnswer}>{p.answer}</Text>
          </View>
        ))}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Neighborhood</Text>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map-outline" size={28} color={colors.textMuted} />
          </View>
        </View>
      </ScrollView>

      <View style={styles.actionBar}>
        <TouchableOpacity style={styles.actionCircle}>
          <Ionicons name="close" size={26} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionHeart}>
          <Ionicons name="heart" size={28} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionCircle}>
          <Ionicons name="chatbubble-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  photoWrap: { width: '100%', aspectRatio: 0.8, backgroundColor: '#2a2530' },
  photoPlaceholder: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#332b3d',
  },
  photoInitial: { fontSize: 90, fontWeight: '800', color: 'rgba(255,255,255,0.12)' },
  topBar: {
    position: 'absolute',
    top: 50,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topTitle: { color: '#fff', fontSize: 17, fontWeight: '700' },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 20,
    paddingTop: 60,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  name: { color: '#fff', fontSize: 26, fontWeight: '800', marginBottom: 6 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 3 },
  infoText: { color: '#e5e2ea', fontSize: 13 },
  section: { paddingHorizontal: 20, marginTop: 28 },
  sectionTitle: { color: colors.textPrimary, fontSize: 20, fontWeight: '800', marginBottom: 14 },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: 16,
  },
  bio: { color: colors.textSecondary, fontSize: 14, lineHeight: 21 },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { borderWidth: 1.5, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  chipText: { color: colors.textPrimary, fontSize: 11, fontWeight: '700', letterSpacing: 0.3 },
  promptCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: 18,
    marginHorizontal: 20,
    marginTop: 20,
  },
  promptLabel: { fontSize: 13, fontWeight: '700', marginBottom: 8 },
  promptAnswer: { color: colors.textPrimary, fontSize: 19, fontWeight: '600', lineHeight: 26 },
  mapPlaceholder: {
    height: 140,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionBar: {
    position: 'absolute',
    bottom: 24,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  actionCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionHeart: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: colors.pink,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.pink,
    shadowOpacity: 0.6,
    shadowRadius: 12,
    elevation: 8,
  },
});