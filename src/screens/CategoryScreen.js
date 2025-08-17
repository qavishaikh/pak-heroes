import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import HeroCard from '../components/HeroCard';
import { heroesByCategory } from '../data/heroesByCategory'; // import correct data

export default function CategoryScreen({ route, navigation }) {
  const { categoryTitle } = route.params;

  const heroesList = heroesByCategory[categoryTitle] || [];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{categoryTitle}</Text>
      <FlatList
        data={heroesList}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <HeroCard
            name={item.name}
            description={`DOB: ${item.dob} | DOD: ${item.dod}`}
            onPress={() => navigation.navigate('HeroDetail', { hero: item })}
          />
        )}
        contentContainerStyle={{ padding: 12 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', padding: 12, textAlign: 'center' },
});
