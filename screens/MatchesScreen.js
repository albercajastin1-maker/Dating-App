import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../components/Avatar';
import { colors } from '../theme';
import { PROFILES } from '../data';

export default function MatchesScreen({ onOpenProfile }) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ paddingBottom: 40 }}>
      <View style={styles.topBar}>
        <View style={styles.brand}>
          <View style={styles.logoBadge}>
            <Ionicons name="heart" size={16} color={colors.pink} />
          </View>
          <Text style={styles.brandText}>SoulSync</Text>
        </View>
        <Avatar name="You" size={38} />
      </View>

      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>New Sparks</Text>
        <View style={styles.pill}>
          <Text style={styles.pillText}>5 NEW</Text>
        </View>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}
      >
        {PROFILES.map((p, i) => (
          <TouchableOpacity key={p.id} style={{ alignItems: 'center' }} onPress={() => onOpenProfile(p)}>
            <View>
              <Avatar name={p.name} size={72} rounded="square" ringColor={i === 0 ? colors.pink : undefined} />
              {i === 0 && <View style={styles.newDot} />}
            </View>
            <Text style={styles.sparkName}>{p.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={[styles.sectionHeaderRow, { marginTop: 32 }]}>
        <Text style={styles.sectionTitle}>Secret Admirers</Text>
        <View style={styles.pill}>
          <Text style={styles.pillText}>12 LIKES</Text>
        </View>
      </View>
      <View style={styles.grid}>
        {[0, 1, 2].map((i) => (
          <View
            key={i}
            style={[
              styles.blurCard,
              { backgroundColor: i === 0 ? 'rgba(168,85,247,0.18)' : 'rgba(255,255,255,0.05)' },
            ]}
          >
            <Ionicons name="heart-outline" size={22} color={colors.pinkSoft} />
          </View>
        ))}
        <View style={[styles.blurCard, styles.unlockCard]}>
          <View style={styles.lockCircle}>
            <Ionicons name="lock-closed" size={18} color={colors.pink} />
          </View>
          <Text style={styles.unlockTitle}>Unlock All</Text>
          <Text style={styles.unlockSub}>See everyone who likes you.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  logoBadge: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  brandText: { color: colors.pink, fontSize: 20, fontWeight: '800' },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: { color: colors.textPrimary, fontSize: 22, fontWeight: '800' },
  pill: {
    backgroundColor: colors.card,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  pillText: { color: colors.textSecondary, fontSize: 11, fontWeight: '700' },
  newDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.pink,
    borderWidth: 2,
    borderColor: colors.bg,
  },
  sparkName: { color: colors.textPrimary, fontSize: 13, fontWeight: '600', marginTop: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 20, gap: 14 },
  blurCard: {
    width: '46.5%',
    aspectRatio: 0.85,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: 14,
  },
  unlockCard: {
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: 16,
  },
  lockCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(255,61,113,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  unlockTitle: { color: colors.textPrimary, fontSize: 16, fontWeight: '700', marginBottom: 4 },
  unlockSub: { color: colors.textSecondary, fontSize: 12, textAlign: 'center' },
});