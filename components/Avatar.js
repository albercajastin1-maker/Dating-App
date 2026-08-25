import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PALETTE = ['#ff3d71', '#a855f7', '#3d7bff', '#22c55e', '#f59e0b', '#ef4444'];

function colorForName(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return PALETTE[Math.abs(hash) % PALETTE.length];
}

// Stand-in for a real profile photo. Swap with <Image source={...} /> once
// you have real photos — just keep the same size/style props.
export default function Avatar({ name = '?', size = 48, rounded = 'circle', ringColor, style }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  const bg = colorForName(name);
  const borderRadius = rounded === 'circle' ? size / 2 : size * 0.28;

  return (
    <View
      style={[
        styles.wrap,
        ringColor && {
          borderWidth: 3,
          borderColor: ringColor,
          borderRadius: borderRadius + 6,
          padding: 2,
        },
        style,
      ]}
    >
      <View
        style={{
          width: size,
          height: size,
          borderRadius,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '700', fontSize: size * 0.36 }}>{initials}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', justifyContent: 'center' },
});