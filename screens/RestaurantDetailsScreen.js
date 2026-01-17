import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
 
const RestaurantDetailScreen = ({ route }) => {
  const navigation = useNavigation();
  const { restaurant } = route.params || {};
 
  const [quantity, setQuantity] = useState(null);
  const [selectedAddOn, setSelectedAddOn] = useState(null);
  const [pressedButton, setPressedButton] = useState(null);
  // const formatCount = (quantities) => (quantities < 10 ? `0${quantities}` : '${quantities}');

  const handleIncrement = () => {
    setQuantity(quantity + 1);
    setPressedButton('increment');
  };
 
  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
      setPressedButton('decrement');
    }
  };
 
  const handleAddToCart = () => {
    // Handle add to cart functionality
  };
 
  const handleSeeReviews = () => {
    () => navigation.navigate('Review');
  };
 
  const addOns = [
    { name: 'Pepper Julienned', price: 2.30, image: require('../images/p1.png') },
    { name: 'Baby Spinach', price: 4.70, image: require('../images/p2.png')},
    { name: 'Mushroom', price: 2.50, image: require('../images/p3.png') },
  ];
 
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoriteButton}>
          <Image source={require('../images/fav.png')} style={styles.icon} />
        </TouchableOpacity>
      </View>
 
      <Image source={restaurant?.image} style={styles.image} />
 
      <View style={styles.detailsContainer}>
        <Text style={styles.name}>{restaurant?.name}</Text>
        <View style={styles.ratingContainer}>
          <Image source={require('../images/star.png')} style={styles.starIcon} />
          <Text style={styles.rating}>{restaurant?.rating} (30+)</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Review')}>
            <Text style={styles.seeReviewText}>See Review</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.prices}>$</Text>
          <Text style={styles.price}>9.50</Text>
          <View style={styles.quantityContainer}>
          <TouchableOpacity
              onPress={handleDecrement}
              style={[
                styles.quantityButton,
                pressedButton === 'decrement' && styles.pressedButton 
              ]}
            >
              <Text style={styles.quantityButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.quantity}>{(quantity)}</Text>
            <TouchableOpacity
              onPress={handleIncrement}
              style={[
                styles.quantityButton,
                pressedButton === 'increment' && styles.pressedButton 
              ]}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={styles.description}>
          Brown the beef better. Lean ground beef – I like 
          to use 85% lean angus. Garlic – use fresh 
          chopped. Spices – chili powder, cumin, onion
          powder.
        </Text>
        <Text style={styles.addOnTitle}>Choice of Add On</Text>
        <View style={styles.addOnContainer}>
          {addOns.map((addon, index) => (
            <TouchableOpacity
              key={index}
onPress={() => setSelectedAddOn(addon.name)}
              style={styles.addOnRow}
            >
              <Image source={addon.image} style={styles.addOnImage} />
              <Text style={styles.addOnText}>{addon.name}</Text>
              <Text style={styles.addOnPrice}>+${addon.price.toFixed(2)}</Text>
              <View style={[styles.radio, selectedAddOn === addon.name && styles.selectedRadio]} >
                {selectedAddOn === addon.name && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={styles.addButton}>
          <Image source={require('../images/cartt.png')} style={styles.addButtonImage} />
          <Text style={styles.addButtonText}>ADD TO CART</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 1,
  },
  backButton: {
    paddingHorizontal: 9,
    paddingVertical: 2,
    backgroundColor: '#fff',
    borderRadius: 19,
    left: 17,
  },
  backButtonText: {
    color: '#000',
    fontSize: 30,
  },
  favoriteButton: {
    top: 7,
    right: -1,
  },
  icon: {
    width: 60,
    height: 50,
  },
  image: {
    width: '90%',
    height: 200,
    left: 22,
    top: 10,
    borderRadius: 20,
    // borderBottomLeftRadius: 16,
    // borderBottomRightRadius: 16,
},
  detailsContainer: {
    padding: 16,
  },
  name: {
    fontSize: 26,
    fontFamily: 'SofiaProBold',
    color: '#000',
    marginVertical: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  starIcon: {
    width: 16,
    height: 16,
  },
  rating: {
    fontSize: 14,
    fontFamily: 'SofiaProBold',
    marginLeft: 8,
  },
  seeReviewText: {
    fontSize: 14,
    color: '#FF6C4F',
    marginLeft: 12,
    textDecorationLine: 'underline',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    left: 6,
    marginBottom: 25,
  },
  prices: {
    fontSize: 15,
    fontFamily: 'SofiaProMedium',
    color: '#FF6C4F',
    marginRight: 3,
    top: 4,
  },
  price: {
    fontSize: 27,
    fontFamily: 'SofiaProBold',
    color: '#FF6C4F',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 170,
  },
//   quantityButton: {
//     borderWidth: 1,
//     borderColor: '#FF6C4F',
//     padding: 8,
//     borderRadius: 50,
//     backgroundColor: '#fff',
//   },
quantityButton: {
    borderWidth: 1,
    borderColor: '#FF6C4F',
    padding: 8,
    borderRadius: 50,
    backgroundColor: '#fff',
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5,
  },
  pressedButton: {
    backgroundColor: '#FF6C4F',
  },
//   pressedButtonText: {
//     Color: '#fff',
//   },
  quantityButtonText: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    color: 'gray',
  },
  description: {
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    lineHeight:30,
    color: 'gray',
    marginVertical: 8,
  },
  quantity: {
    fontSize: 18,
    color: '#000',
    marginHorizontal: 16,
  },
  addOnTitle: {
    fontSize: 16,
    fontFamily: 'SofiaProBold',
    color: '#000',
    marginVertical: 12,
  },
  addOnContainer: {
    flexDirection: 'column',
    marginBottom: 40,
  },
  addOnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  addOnImage: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 8,
  },
  addOnText: {
    fontSize: 14,
    fontFamily: 'SofiaProMedium',
    color: '#000',
    flex: 1,
  },
  addOnPrice: {
    fontSize: 14,
    marginRight: 8,
  },
  radio: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FF6C4F',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
  },
  selectedRadio: {
    borderColor: '#FF6C4F',
    backgroundColor: '#FFF',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF6C4F',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6C4F',
    paddingVertical: 12,
    borderRadius: 35,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 30,
    width: '45%',
  },
  addButtonImage: {
    width: 32,
    height: 32,
    left: 10,
    marginRight: 20,
  },
  addButtonText: {
    alignItems: 'center',
    color: '#fff',
    fontSize: 16,
    left: -1,
    fontFamily: 'SofiaProMedium',
  },
});
 
export default RestaurantDetailScreen;