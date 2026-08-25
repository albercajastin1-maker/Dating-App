import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Avatar from '../components/Avatar';
import { colors } from '../theme';
import { PROFILES } from '../data';

export default function DiscoverScreen({ onOpenProfile }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.header}>Discover</Text>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20, gap: 14 }}>
        {PROFILES.map((p) => (
          <TouchableOpacity key={p.id} style={styles.card} onPress={() => onOpenProfile(p)}>
            <Avatar name={p.name} size={64} rounded="square" />
            <View style={{ marginLeft: 14 }}>
              <Text style={styles.name}>
                {p.name}, {p.age}
              </Text>
              <Text style={styles.sub}>{p.job}</Text>
              <Text style={styles.sub}>{p.location}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textPrimary,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: 14,
  },
  name: { color: colors.textPrimary, fontSize: 18, fontWeight: '700' },
  sub: { color: colors.textSecondary, fontSize: 13, marginTop: 2 },
});