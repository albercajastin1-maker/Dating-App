import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Avatar from '../components/Avatar';
import { colors } from '../theme';

export default function ProfileScreen({ userName, onLogout }) {
  return (
    <View style={styles.screen}>
      <Avatar name={userName || 'You'} size={90} style={{ marginBottom: 16 }} />
      <Text style={styles.name}>{userName || 'Your Name'}</Text>
      <Text style={styles.sub}>Edit your profile, photos, and preferences.</Text>
      <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', padding: 24 },
  name: { color: colors.textPrimary, fontSize: 22, fontWeight: '800', marginBottom: 6 },
  sub: { color: colors.textSecondary, fontSize: 14, textAlign: 'center', marginBottom: 30 },
  logoutBtn: { backgroundColor: colors.pink, paddingHorizontal: 32, paddingVertical: 12, borderRadius: 12 },
  logoutText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});