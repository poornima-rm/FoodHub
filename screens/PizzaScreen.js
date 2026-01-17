import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const PizzaScreen = ({ navigation }) => {
  const pizzas = [
    {
      image: require('../images/mushp.jpg'),
      price: '10.35',
      rating: '4.5 ⭐',
      reviews: '(25+)',
      name: 'Pear & Caramelized Onion Pizza',
      description: 'Chicken, gorgonzola and onion ',
    },
    {
      image: require('../images/p22.jpg'),
      price: '11.40',
      rating: '5.0 ⭐',
      reviews: '(25+)',
      name: 'Mozzarella Margherita Pizza',
      description: 'Mozzarella Cheese, and garlic',
    },
    {
      image: require('../images/pizza1.jpg'),
      price: '12.34',
      rating: '3.5 ⭐',
      reviews: '(25+)',
      name: 'Red N Hot Pizza',
      description: 'Chicken, Chilli',
    },
  ];
 
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={[styles.arrowButton, styles.shadow]} onPress={() => navigation.goBack()}>
          <Text style={styles.arrowText}>{'<'}</Text>
        </TouchableOpacity>
        <Image source={require('../images/pizzabg.png')} style={styles.headerImage} />
        <View style={styles.textContainer}>
          <Text style={styles.fastText}>Fast</Text>
          <Text style={styles.foodText}>Food</Text>
          <Text style={styles.subtitle}>80 types of pizza</Text>
        </View>
      </View>
      <View style={styles.sortRow}>
        <Text style={styles.sortText}>Sort by: </Text>
        <Text style={styles.sortText1}>popular </Text>
        <Image source={require('../images/down.jpg')} style={styles.DownIcon} />
        <Image source={require('../images/filterr.png')} style={[styles.sortIcon,styles.shadow]} />
      </View>
      {pizzas.map((pizza, index) => (
        <View key={index} style={styles.pizzaContainer}>
          <Image source={pizza.image} style={styles.pizzaImage} />
          <View style={styles.priceContainer}>
            <Text style={styles.dollarSign}>$</Text>
            <Text style={styles.price}>{pizza.price}</Text>
          </View>
          <TouchableOpacity style={styles.likeButton}>
            <Image source={require('../images/fav.png')} style={styles.likeIcon} />
          </TouchableOpacity>
          <View style={[styles.ratingContainer,styles.shadow]}>
            <Text style={styles.rating}>{pizza.rating}</Text>
 <Text style={styles.reviews}>{pizza.reviews}</Text>
          </View>
          <View style={styles.pizzaInfo}>
 <Text style={styles.name}>{pizza.name}</Text>
            <Text style={styles.description}>{pizza.description}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    marginBottom: 20,
  },
  arrowButton: {
    position: 'absolute',
    left: 25,
    top: 35,
    paddingHorizontal: 14,
    backgroundColor: 'white',
    padding: 7,
    borderRadius: 10,
  },
  arrowText: {
    fontSize: 20,
    color: '#000',
  },
  headerImage: {
    width: 250,
    height: 250,
    position: 'absolute',
    right: 1,
    top:1,
  },
  textContainer: {
    marginLeft: 30,
    marginTop: 60,
  },
  fastText: {
    fontSize: 45,
    fontFamily: 'SofiaProBold',
    color: '#000',
    marginLeft: 10,
    marginTop: 50,
  },
  foodText: {
    fontSize: 50,
    fontWeight: 'bold',
    color: '#ff6c47',
    marginLeft: 10,
    fontFamily: 'SofiaProBold',
    marginHorizontal:20,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    color: 'gray',
    marginTop: 5,
    marginLeft: 10,
    fontWeight: '500',
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 26,
    marginBottom: 20,
  },
  sortText: {
    fontSize: 15,
    color: '#000',
    marginLeft:15,
    fontSize: 15,
  },
   sortText1: {
    fontSize: 15,
    color: '#ff6c47',
    marginLeft:-160,
  },
  sortIcon: {
    width: 40,
    height: 30,
    marginRight:18,
  },
    DownIcon: {
    width: 12,
    height: 12,
    marginLeft:-160,
    top: 2,
  },
 
  pizzaContainer: {
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 2,
    width: '80%',
    alignSelf: 'center',
    marginTop:-10,
    marginBottom:30,
  },
  pizzaImage: {
    width: '100%',
    height: 200,
  },
  priceContainer: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 15,
  },
  dollarSign: {
    color: '#ff6c47',
    fontFamily: 'SofiaProBold',
    fontSize: 15,
  },
  price: {
    color: '#000',
    fontFamily: 'SofiaProBold',
    marginLeft: 2,
    fontSize: 15,
  },
  likeButton: {
    position: 'absolute',
    top: 5,
    right: 10,
  },
  likeIcon: {
    width: 40,
    height: 60,
  },
  ratingContainer: {
    position: 'absolute',
    bottom: 60,
    left: 10,
    backgroundColor: '#fff',
    padding: 5,
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontWeight: 'bold',
    color: '#000',
  },
  reviews: {
    marginLeft: 5,
    color: 'gray',
  },
  pizzaInfo: {
    padding: 15,
    top: 7,
  },
  name: {
    fontSize: 18,
    fontFamily: 'SofiaProBold',
    color: '#000',
  },
  description: {
    fontSize: 14,
    fontFamily: 'SofiaProBold',
    color: 'gray',
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 4,
  },
});
 
export default PizzaScreen;
 