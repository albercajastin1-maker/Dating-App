import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../components/Avatar';
import { colors } from '../theme';

export default function ChatDetailScreen({ conversation, profile, onBack }) {
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState(conversation.messages);

  const send = () => {
    if (!draft.trim()) return;
    setMessages([...messages, { id: Date.now().toString(), from: 'me', text: draft, time: 'Now', read: false }]);
    setDraft('');
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={{ padding: 4 }}>
          <Ionicons name="arrow-back" size={22} color={colors.pink} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chat Detail</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.profileRow}>
        <Avatar name={profile.name} size={44} />
        <View style={{ marginLeft: 10, flex: 1 }}>
          <Text style={styles.profileName}>{profile.name}</Text>
          {conversation.online && (
            <View style={styles.onlineRow}>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineText}>ONLINE NOW</Text>
            </View>
          )}
        </View>
        <Ionicons name="ellipsis-vertical" size={18} color={colors.textSecondary} />
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20, gap: 14 }}>
        <Text style={styles.dayDivider}>TODAY</Text>
        <Text style={styles.matchedText}>You matched with {profile.name}</Text>

        {messages.map((msg) => {
          const mine = msg.from === 'me';
          if (msg.type === 'image') {
            return (
              <View key={msg.id} style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '75%' }}>
                <View style={styles.imageBubble}>
                  <View style={styles.imagePlaceholder}>
                    <Ionicons name="image-outline" size={26} color={colors.textMuted} />
                  </View>
                  <Text style={styles.imageCaption}>{msg.caption}</Text>
                </View>
                <View style={[styles.bubble, styles.bubbleReceived, { marginTop: 8 }]}>
                  <Text style={styles.bubbleText}>{msg.text}</Text>
                </View>
                <Text style={styles.time}>{msg.time}</Text>
              </View>
            );
          }
          return (
            <View key={msg.id} style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '78%' }}>
              <View style={[styles.bubble, mine ? styles.bubbleSent : styles.bubbleReceived]}>
                <Text style={[styles.bubbleText, mine && styles.bubbleTextSent]}>{msg.text}</Text>
              </View>
              <View style={[styles.timeRow, { justifyContent: mine ? 'flex-end' : 'flex-start' }]}>
                <Text style={styles.time}>{msg.time}</Text>
                {mine && msg.read && (
                  <Ionicons name="checkmark-done" size={14} color={colors.pink} style={{ marginLeft: 4 }} />
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Type a message…"
          placeholderTextColor={colors.textMuted}
          value={draft}
          onChangeText={setDraft}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={send}>
          <Ionicons name="send" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 14,
  },
  headerTitle: { color: colors.textPrimary, fontSize: 20, fontWeight: '800' },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  profileName: { color: colors.textPrimary, fontSize: 17, fontWeight: '700' },
  onlineRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 2 },
  onlineDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: colors.pink },
  onlineText: { color: colors.pink, fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  dayDivider: { alignSelf: 'center', color: colors.textMuted, fontSize: 11, fontWeight: '700', letterSpacing: 1 },
  matchedText: { alignSelf: 'center', color: colors.textSecondary, fontSize: 13, marginBottom: 8 },
  bubble: { borderRadius: 18, paddingHorizontal: 16, paddingVertical: 12 },
  bubbleReceived: { backgroundColor: colors.card, borderBottomLeftRadius: 4 },
  bubbleSent: { backgroundColor: colors.pink, borderBottomRightRadius: 4 },
  bubbleText: { color: colors.textPrimary, fontSize: 14, lineHeight: 20 },
  bubbleTextSent: { color: '#2a0010' },
  timeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  time: { color: colors.textMuted, fontSize: 11 },
  imageBubble: { backgroundColor: colors.card, borderRadius: 14, padding: 8 },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 10,
    backgroundColor: '#221f29',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  imageCaption: { color: colors.textSecondary, fontSize: 11, textAlign: 'center' },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
  },
  input: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.pink,
    alignItems: 'center',
    justifyContent: 'center',
  },
});