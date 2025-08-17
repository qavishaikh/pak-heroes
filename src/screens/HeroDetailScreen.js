import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';

export default function HeroDetailScreen({ route }) {
  const { hero } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image source={hero.image} style={styles.image} />
      <Text style={styles.title}>{hero.name}</Text>
      {hero.history.map((paragraph, index) => (
        <Text key={index} style={styles.body}>{paragraph}</Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  image: { width: '100%', height: 250, borderRadius: 10, marginBottom: 15 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  body: { fontSize: 16, lineHeight: 22, marginBottom: 12 },
});
