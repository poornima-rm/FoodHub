import React, { useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, ScrollView, StyleSheet, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CategoryItem from '../components/CategoryItem';
import FeaturedItem from '../components/FeaturedItem';
import PopularItem from '../components/PopularItem';
 
const HomeScreen = () => {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState(null);
 
  const categories = [
    { name: 'Burger', image: require('../images/burger.jpg') },
    { name: 'Donut', image: require('../images/donot.jpg') },
    { name: 'Pizza', image: require('../images/pizza.jpg') },
    { name: 'Mexican', image: require('../images/mexican.jpg') },
    { name: 'Asian', image: require('../images/asian.jpg') },
  ];
 
  const featuredRestaurants = [
    { name: "Biryaniwala", image: require('../images/ress.png'), rating: 4.5, reviews: 25, description: ['Burger', 'Chicken', 'Fast Food'] },
    { name: 'Garlica', image: require('../images/res4.jpg'), rating: 4.7, reviews: 50, description: ['Coffee', 'Beverages'] },
  ];
 
  const popularItems = [
    { name: 'Ice', image: require('../images/ice.jpg'), price: '$5.50' },
    { name: 'Coffee', image: require('../images/cof.jpg'), price: '$8.25' },
  ];
 
  const handleCategoryPress = (category) => {
    setSelectedCategory(category);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.navigate('Drawer')} style={styles.shadow}>
            <Image source={require('../images/sidemenu.jpg')} style={styles.menuIcon} />
          </TouchableOpacity>
          <View style={styles.deliveryContainer}>
            <Text style={styles.deliveryText}>Deliver to</Text>
            <Image source={require('../images/down.jpg')} style={styles.downArrow} />
            <View style={styles.addressContainer}>
              <Text style={styles.addressText}>4102 Pretty View Lane</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')} style={styles.shadow}>
            <Image source={require('../images/Prof.png')} style={styles.profileImage} />
          </TouchableOpacity>
        </View>
        <Text style={styles.title}>What would you like to order</Text>
        <View style={styles.searchContainer}>
          <View style={[styles.searchBar, styles.shadow]}>
            <Image source={require('../images/search.jpg')} style={styles.searchIcon} />
            <TextInput placeholder="Find food or restaurant..." style={styles.searchInput} />
          </View>
          <TouchableOpacity style={styles.shadow}>
            <Image source={require('../images/filterr.png')} style={[styles.filterIcon, styles.shadow]} />
          </TouchableOpacity>
        </View>
        <FlatList
          data={categories}
          renderItem={({ item }) => (
            <CategoryItem
              item={item}
isSelected={selectedCategory === item.name}
onPress={() => handleCategoryPress(item.name)}
              textStyle={styles.categoryText}
            />
          )}
keyExtractor={item => item.name}
          horizontal
          showsHorizontalScrollIndicator={true}
          style={styles.categoriesList}
        />
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Restaurants</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Pizza') }>
              <Text style={styles.viewAllText}>View All &gt;</Text>
            </TouchableOpacity>
          </View>
          <FlatList
           data={featuredRestaurants}
           renderItem={({ item }) => <FeaturedItem item={item} />}
           keyExtractor={item => item.name}
           horizontal
           showsHorizontalScrollIndicator={false}
          />
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Items</Text>
          <FlatList
            data={popularItems}
            renderItem={({ item }) => <PopularItem item={item} />}
keyExtractor={item => item.name}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
        </View>
      </ScrollView>
      <View style={styles.bottomNavigator}>
        <TouchableOpacity>
          <Image source={require('../images/home.png')} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity  onPress={() => navigation.navigate('Delivery')}>
          <Image source={require('../images/location.png')} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
          <Image source={require('../images/cart.png')} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('Favourites')}>
          <Image source={require('../images/facourites.png')} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity  onPress={() => navigation.navigate('Orders')}>
          <Image source={require('../images/favourites.png')} style={styles.icon} />
        </TouchableOpacity>
      </View>
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingLeft: 10,
    paddingRight: 0,
    backgroundColor: '#ffff',
  },
  scrollView: {
    padding: 16,
    marginBottom: 70,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuIcon: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: 'white',
    borderColor: '#f0f0f0',
    padding: 2,
    borderWidth: 2,
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 3,
  },
  deliveryContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  deliveryText: {
    fontSize: 16,
    fontFamily: 'SofiaProBold',
    color: 'grey',
    textAlign: 'center',
  },
  addressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addressText: {
    fontSize: 16,
    fontFamily: 'SofiaProBold',
    color: 'orange',
  },
  downArrow: {
       width: 10,
       height: 16,
       marginLeft: 4,
       marginTop: -18,
       marginBottom: 6,
       marginRight: -90,
     },
     profileImage: {
       width: 49,
       height: 49,
       borderRadius: 20,
     },
     title: {
       fontSize: 30,
       fontFamily: 'SofiaProBold',
       marginVertical: 16,
       color: '#000',
     },
     searchContainer: {
       flexDirection: 'row',
       alignItems: 'center',
       marginBottom: 16,
     },
     searchBar: {
       flex: 1,
       flexDirection: 'row',
       alignItems: 'center',
       backgroundColor: '#fff',
       borderColor: '#f0f0f0',
       borderWidth: 2,
       padding: 2,
       borderRadius: 10,
     },
     searchIcon: {
       width: 20,
       height: 20,
       left: 8,
       marginRight: 12,
     },
     searchInput: {
       flex: 1,
       fontFamily: 'SofiaProMedium',
     },
     filterIcon: {
       width: 48,
       height: 48,
       marginLeft: 10,
       borderColor: '#f0f0f0',
       borderWidth: 1,
       backgroundColor: '#fff',
       padding: 2,
     },
     categoriesList: {
       marginBottom: 16,
     },
     categoryText: {
       fontSize: 12,
       fontFamily: 'SofiaProLight',
     },
     section: {
       marginBottom: 16,
     },
     sectionHeader: {
       flexDirection: 'row',
       justifyContent: 'space-between',
       alignItems: 'center',
       marginBottom: 8,
     },
     sectionTitle: {
       fontSize: 19,
       color: '#000',
       fontFamily: 'SofiaProBold',
       marginBottom: 9,
     },
     viewAllText: {
       fontSize: 15,
       fontFamily: 'SofiaProBold',
       color: '#FF6C4F',
       marginRight: 10,
     },
     bottomNavigator: {
       flexDirection: 'row',
       justifyContent: 'space-around',
       alignItems: 'center',
       position: 'absolute',
       bottom: 0,
       left: 0,
       right: 0,
       height: 60,
       backgroundColor: '#fff',
       padding: 10,
       borderTopWidth: 1,
       borderTopColor: '#e0e0e0',
     },
     icon: {
       width: 24,
       height: 24,
     },
   });
 
   export default HomeScreen;
