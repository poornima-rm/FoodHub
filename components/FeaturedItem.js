import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const FeaturedItem = ({ item }) => {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate('RestaurantDetail', { restaurant: item });
  };
  
  return (
  <TouchableOpacity onPress={handlePress} style={[styles.featuredItem, styles.shadow]}>
    <View style={styles.imageContainer}>
      <Image source={item.image} style={styles.featuredImage} />
      <TouchableOpacity onPress={() => navigation.navigate('Revrest')} style={styles.ratingContainer}>
      <Text style={styles.ratingtext}>{item.rating} ⭐ <Text style={styles.reviewtext}>({item.reviews}+)</Text></Text>
      </TouchableOpacity>
      <Image source={require('../images/fav.png')} style={styles.favoriteIcon} />
    </View>
    <View style={styles.featuredContent}>
      <View style={styles.featuredNameContainer}>
      <Text style={styles.featuredName}>{item.name}</Text>
        <Image source={require('../images/tickk.png')} style={styles.nameIcon} /> 
      </View>
      <View style={styles.deliveryInfo}>
        <View style={styles.infoContainer}>
          <Image source={require('../images/delivery.png')} style={styles.icon} />
          <Text style={styles.infoText}>Free Delivery{item.deliveryTime}</Text>
          <Image source={require('../images/timer.png')} style={styles.icon} />
          <Text style={styles.infoText}>10-15 mins{item.deliveryTime}</Text>
        </View>
      </View>
      <View style={styles.featuredDescriptionContainer}>
        {item.description.map((desc, index) => (
          <Text key={index} style={styles.featuredDescription}>{desc}</Text>
        ))}
      </View>
    </View>
  </TouchableOpacity>
);
};
 
const styles = StyleSheet.create({
  featuredItem: {
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom:8,

  },
  imageContainer: {
    position: 'relative',
  },
  featuredImage: {
    width: 240,
    height: 160,
  },
  ratingContainer: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'white',
    padding: 6,
    borderRadius: 18,
  },
  ratingtext: {
    fontSize: 14,
    color: '#000',
    fontFamily: 'SofiaProBold',
  },
  reviewtext: {
    textAlign: 'center',
    fontSize: 10,
    fontFamily: 'SofiaProMedium',
  },
  favoriteIcon: {
    position: 'absolute',
    top: 4,
    right: -5,
    width: 60,
    height: 50,
  },
  featuredContent: {
    padding: 8,
    backgroundColor: '#fff',
    width: 240,
    marginBottom:-5,
  },
  featuredNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featuredName: {
    fontFamily: 'SofiaProBold',
    fontSize: 16,
    marginRight: 8,
    color: '#000',
  },
  nameIcon: {
    width: 16,
    height: 16,
    marginLeft: 0,
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  icon: {
    width: 16,
    height: 16,
    marginRight: 4,
  },
  infoText: {
    fontSize: 14,
    marginRight: 10,
    fontFamily: 'SofiaProMedium',
    color: 'grey',
  },
  featuredDescriptionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
  },
  featuredDescription: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 38,
    marginRight: 4,
    marginBottom: 10,
    fontSize: 12,
    fontFamily: 'SofiaProMedium',
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 2,
  },
});
 
export default FeaturedItem;