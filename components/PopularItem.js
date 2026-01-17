import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
 
const PopularItem = ({ item }) => {
  return (
    <View style={[styles.popularItem, styles.shadow]}>
      <Image source={item.image} style={styles.popularImage} />
      <View style={styles.ratingContainer}>
      <Text style={styles.ratingtext}>{item.rating} 5.50 <Text style={styles.reviewtext}></Text></Text>
      </View>
      <Image source={require('../images/fav.png')} style={styles.favoriteIcon} />
    </View>
  );
};
 
const styles = StyleSheet.create({
  popularItem: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignContent: 'space-between',
    borderRadius: 35,
    marginRight: 10,
    backgroundColor: 'white',
    overflow: 'hidden',
    width: 160,
    borderWidth: 0,
    marginBottom: 5,
  },
  popularImage: {
    width: '100%',
    height: 170,
    borderRadius: 35,
    // borderTopLeftRadius: 10,
    // borderBottomLeftRadius: 10,
    // borderTopRightRadius: 10,
    // borderBottomRightRadius: 10,
  },
  // popularInfo: {
  //   flex: 1,
  //   padding: 10,
  // },
  // popularName: {
  //   fontSize: 16,
  //   fontFamily: 'SofiaProBold',
  // },
  // popularPrice: {
  //   fontSize: 14,
  //   color: 'grey',
  // },
  ratingContainer: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'white',
    padding: 6,
    borderRadius: 16,
  },
  ratingtext: {
    fontSize: 15,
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
    right: -1,
    width: 60,
    height: 50,
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
});
 
export default PopularItem;