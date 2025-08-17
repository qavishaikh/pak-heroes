import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HeroCard({ name, description, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={{ padding: 12 }}>
        <Text style={styles.name}>{name}</Text>
        <Text numberOfLines={2} style={styles.desc}>{description}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    elevation: 2,
    marginHorizontal: 6,
  },
  name: { fontWeight: '700', fontSize: 16 },
  desc: { color: '#444', marginTop: 6 },
});
