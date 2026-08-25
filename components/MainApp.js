import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import BottomTabBar from './BottomTabBar';
import DiscoverScreen from '../screens/DiscoverScreen';
import MatchesScreen from '../screens/MatchesScreen';
import MessagesScreen from '../screens/MessagesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import UserDetailScreen from '../screens/UserDetailScreen';
import ChatDetailScreen from '../screens/ChatDetailScreen';
import { PROFILES } from '../data';
import { colors } from '../theme';

export default function MainApp({ userName, onLogout }) {
  const [activeTab, setActiveTab] = useState('matches');
  const [openProfile, setOpenProfile] = useState(null);
  const [openChat, setOpenChat] = useState(null);

  // Pushed screens replace the tab view entirely, like a stack navigator
  if (openProfile) {
    return <UserDetailScreen profile={openProfile} onBack={() => setOpenProfile(null)} />;
  }

  if (openChat) {
    const profile = PROFILES.find((p) => p.id === openChat.profileId);
    return <ChatDetailScreen conversation={openChat} profile={profile} onBack={() => setOpenChat(null)} />;
  }

  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        {activeTab === 'discover' && <DiscoverScreen onOpenProfile={setOpenProfile} />}
        {activeTab === 'matches' && <MatchesScreen onOpenProfile={setOpenProfile} />}
        {activeTab === 'messages' && <MessagesScreen onOpenChat={setOpenChat} />}
        {activeTab === 'profile' && <ProfileScreen userName={userName} onLogout={onLogout} />}
      </View>
      <BottomTabBar activeTab={activeTab} onChangeTab={setActiveTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
});