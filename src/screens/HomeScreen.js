import React, { useLayoutEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ImageBackground, SafeAreaView, TouchableOpacity } from 'react-native';
import CategoryTile from '../components/CategoryTile';
import Ionicons from 'react-native-vector-icons/Ionicons';  // import icon

const categories = [
  { title: 'Freedom Fighters', image: require('../../assets/images/heroes/cate21.jpg') },
  { title: 'Armed Forces Heroes', image: require('../../assets/images/heroes/cate22.jpg') },
  { title: 'Political Leaders', image: require('../../assets/images/heroes/cate23.jpg') },
  { title: 'Scientists & Innovators', image: require('../../assets/images/heroes/cate4.png') },
  { title: 'Sports Legends', image: require('../../assets/images/heroes/cate24.jpg') },
  { title: 'Social Reformers & Humanitarians', image: require('../../assets/images/heroes/cate25.png') },
  { title: 'Poets & Writers', image: require('../../assets/images/heroes/cate26.png') },
  { title: 'Cultural Icons', image: require('../../assets/images/heroes/cate8.webp') },
  { title: 'Martyrs of Independence', image: require('../../assets/images/heroes/cate9.jpg') },
  { title: 'Women of Courage', image: require('../../assets/images/heroes/cate27.webp') },
  { title: 'Defenders of Democracy', image: require('../../assets/images/heroes/cate28.jpg') },
  { title: 'National Award Winners', image: require('../../assets/images/heroes/cate29.jpg') },
];

export default function HomeScreen({ navigation }) {

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          onPress={() => navigation.navigate('About')}
          style={{ marginRight: 15 }}
          accessible={true}
          accessibilityLabel="About"
        >
          <Ionicons name="information-circle-outline" size={28} color="#fff" />
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  const renderItem = ({ item }) => (
    <CategoryTile
      title={item.title}
      image={item.image}
      onPress={() => navigation.navigate('Category', { categoryTitle: item.title })}
    />
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground source={require('../../assets/images/heroes/bg.webp')} style={styles.background}>
        <View style={styles.overlay}>
          <Text style={styles.header}>Categories</Text>
          <FlatList
            data={categories}
            keyExtractor={(item) => item.title}
            renderItem={renderItem}
            numColumns={2}
            contentContainerStyle={styles.list}
          />
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', padding: 12 },
  header: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  list: { paddingBottom: 20 },
});
