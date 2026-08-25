import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import MainApp from './components/MainApp';
import { colors } from './theme';

export default function App() {
  const [screen, setScreen] = useState('splash'); // 'splash' | 'login' | 'signup' | 'main'
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setScreen('login'), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (user) => {
    setUserName(user.name);
    setScreen('main');
  };

  const handleSignUp = (user) => {
    // No backend yet - creating an account logs the user straight in.
    setUserName(user.name);
    setScreen('main');
  };

  const handleLogout = () => {
    setUserName('');
    setScreen('login');
  };

  if (screen === 'splash') {
    return (
      <View style={styles.splashContainer}>
        <Image source={require('./assets/logo.png')} style={styles.logoImage} resizeMode="contain" />
      </View>
    );
  }

  if (screen === 'login') {
    return <LoginScreen onLogin={handleLogin} onGoToSignUp={() => setScreen('signup')} />;
  }

  if (screen === 'signup') {
    return <SignUpScreen onSignUp={handleSignUp} onGoToLogin={() => setScreen('login')} />;
  }

  return <MainApp userName={userName} onLogout={handleLogout} />;
}

const styles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: { width: 200, height: 200 },
});