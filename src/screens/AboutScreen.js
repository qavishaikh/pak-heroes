// src/screens/AboutScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function AboutScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>About This Application</Text>
      <Text style={styles.body}>
        This app is a tribute to Pakistan's heroes across various categories including freedom fighters,
        armed forces heroes, political leaders, scientists, poets, and more. The app provides detailed biographies,
        images, and contributions of these inspiring personalities.
      </Text>
      <Text style={styles.body}>
        The purpose of this application is to educate and inspire users by sharing the rich history and cultural
        heritage of Pakistan. We hope you find the app informative and engaging.
      </Text>
      <Text style={styles.body}>
        Developed by Muhammad Qavi Shaikh. All data and images are sourced from authentic and reliable resources.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 15,
  },
});
