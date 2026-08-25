import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Avatar from '../components/Avatar';
import { colors } from '../theme';
import { CONVERSATIONS, PROFILES } from '../data';

export default function MessagesScreen({ onOpenChat }) {
  return (
    <View style={styles.screen}>
      <Text style={styles.header}>Messages</Text>
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 20, gap: 12 }}>
        {CONVERSATIONS.map((convo) => {
          const profile = PROFILES.find((p) => p.id === convo.profileId);
          const last = convo.messages[convo.messages.length - 1];
          return (
            <TouchableOpacity key={convo.id} style={styles.row} onPress={() => onOpenChat(convo)}>
              <Avatar name={profile.name} size={54} />
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={styles.name}>{profile.name}</Text>
                <Text style={styles.preview} numberOfLines={1}>
                  {last.text}
                </Text>
              </View>
              {convo.online && <View style={styles.onlineDot} />}
            </TouchableOpacity>
          );
        })}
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: 12,
  },
  name: { color: colors.textPrimary, fontSize: 16, fontWeight: '700' },
  preview: { color: colors.textSecondary, fontSize: 13, marginTop: 2 },
  onlineDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.pink },
});