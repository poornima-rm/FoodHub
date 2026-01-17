import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, StyleSheet, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
 
const FavouritesScreen = () => {
  const navigation = useNavigation();
  const [selectedTab, setSelectedTab] = useState('Food Items');
 
  const foodItems = [
    { name: 'Red N Hot Pizza', ingredients: 'Chicken, Chili', price: '12.20', image: require('../images/img2.jpg') },
    { name: 'Chocolate Brownie', ingredients: 'Chocolate Hazelnut Spread, Icecream', price: '15.35', image: require('../images/brownie.jpg') },
    { name: 'Chicken Lasagna', ingredients: 'Chicken, Lasagna sheets, cheese', price: '10.28', image: require('../images/image1.jpg') },
  ];
 
  const handleItemPress = (item) => {
    // Handle item click
console.log(`Clicked on ${item.name}`);
  };
 
  return (
    <View style={styles.container}>
      <View style={styles.header}>
      <TouchableOpacity style={[styles.backButton, styles.shadow]} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>{'<'}</Text>
      </TouchableOpacity>
        <Text style={styles.title}>Favourites</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.profileButton}>
          <Image source={require('../images/Prof.png')} style={styles.profileImage} />
        </TouchableOpacity>
      </View>
      <View style={styles.tabsContainer}>
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, selectedTab === 'Food Items' && styles.activeTab]}
            onPress={() => setSelectedTab('Food Items')}
          >
            <Text style={[styles.tabText, selectedTab === 'Food Items' && styles.activeTabText]}>Food Items</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, selectedTab === 'Restaurants' && styles.activeTab]}
            onPress={() => setSelectedTab('Restaurants')}
          >
            <Text style={[styles.tabText, selectedTab === 'Restaurants' && styles.activeTabText]}>Restaurants</Text>
          </TouchableOpacity>
        </View>
      </View>
      <ScrollView style={styles.scrollView}>
        {foodItems.map((item, index) => (
          <TouchableOpacity key={index} onPress={() => handleItemPress(item)} style={styles.itemContainer}>
            <Image source={item.image} style={styles.itemImage} />
            <View style={styles.overlay}>
              <View style={styles.topRow}>
                <View style={styles.priceContainer}>
                  <Text style={styles.price1}> ${item.price1}</Text>
                  <Text style={styles.price}>{item.price}</Text>
                </View>
                <TouchableOpacity style={styles.favoriteButton}>
                    <Image source={require('../images/fav.png')} style={styles.icon} />
                </TouchableOpacity>
              </View>
              <View style={styles.bottomRow}>
              <View style={[styles.ratingContainer, styles.shadow]}>
                <Text style={styles.ratingtext}> 4.6{item.rating} ⭐ <Text style={styles.reviewtext}>(25+)</Text></Text>
              </View>
              </View>
            </View>
            <View style={styles.descriptionContainer}>
                <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.ingredients}>{item.ingredients}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  backButton: {
    position: 'absolute',
    top: 15,
    left: 20,
    zIndex: 1,
    paddingHorizontal: 9,
    paddingVertical: -1,
    backgroundColor: '#fff',
    borderRadius: 15,
    borderColor: '#f0f0f0',
    borderWidth: 2,
  },
  backButtonText: {
    color: '#000',
    fontSize: 30,
  },
  title: {
    fontSize: 20,
    fontFamily: 'SofiaProBold',
    color: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    left: 130,
    top: -2,
  },
  profileButton: {
    padding: 8,
  },
  profileImage: {
    width: 47,
    height: 47,
    borderRadius: 20,
  },
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: 16,
    top: -15,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderColor: '#f0f0f0',
    borderWidth: 2,
    borderRadius: 25,
  },
  tab: {
    paddingVertical: 13,
    paddingHorizontal: 40,
    borderRadius: 25,
  },
  activeTab: {
    backgroundColor: '#FF6C4F',
  },
  tabText: {
    fontSize: 16,
    color: '#000',
  },
  activeTabText: {
    color: '#fff',
  },
  scrollView: {
    paddingHorizontal: 16,
  },
  itemContainer: {
    marginBottom: 16,
    borderRadius: 30,
    // alignItems: 'center',
    // justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 3,
    width: '93%',
    left: 17,
  },
  itemImage: {
    width: '100%',
    height: 190,
    borderRadius: 22,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
    padding: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    backgroundColor: '#fff',
    paddingVertical: -6,
    paddingHorizontal: 8,
    borderRadius: 22,
  },
  price1: {
    fontSize: 11,
    fontFamily: 'SofiaProLight',
    color: '#FF6C4F',
    top: 16,
    left: -4,
  },
  price: {
    fontSize: 18,
    fontFamily: 'SofiaProBold',
    color: '#000',
    top: -7,
    left: -2,
    marginLeft: 10,
  },
  favoriteButton: {
    top: 7,
    right: -1,
  },
  icon: {
    width: 60,
    height: 50,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingContainer: {
    position: 'absolute',
    top: -111,
    left: 8,
    backgroundColor: 'white',
    paddingVertical: 5,
    paddingHorizontal: 7,
    borderRadius: 16,
    elevation: 3,
  },
  ratingtext: {
    fontSize: 14,
    color: '#000',
    left: -3,
    fontFamily: 'SofiaProBold',
  },
  reviewtext: {
    textAlign: 'center',
    fontSize: 13,
    fontFamily: 'SofiaProLight',
    color: '#000',
  },
  descriptionContainer: {
    padding: 28,
    backgroundColor: '#fff',
  },
  itemName: {
    fontSize: 16,
    fontFamily: 'SofiaProBold',
    color: '#000',
    // alignItems: 'flex-start',
    left: -16,
  },
  ingredients: {
    fontSize: 14,
    fontFamily: 'SofiaProMedium',
    left: -16,
    color: '#666',
    marginBottom: -10,
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
});
 
export default FavouritesScreen;