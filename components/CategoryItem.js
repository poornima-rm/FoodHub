import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
 
const CategoryItem = ({ item, isSelected, onPress, textStyle }) => {
  return (
    <TouchableOpacity
      style={[styles.categoryItem, isSelected && styles.categoryItemSelected, styles.shadow]}
      onPress={onPress}
    >
      <Image source={item.image} style={styles.categoryImage} />
      <Text style={[styles.categoryText, textStyle]}>{item.name}</Text>
    </TouchableOpacity>
  );
};
 
const styles = StyleSheet.create({
  categoryItem: {
    alignItems: 'center',
    marginRight: 15,
    marginLeft: 2,
    backgroundColor: 'white',
    padding: 9,
    borderRadius: 50,
    width: 65,
    height: 110,
    justifyContent: 'center',
    borderColor: 'white',
    borderWidth: 0,
    marginTop: 3,
    marginBottom: 20,
  },
  categoryImage: {
    width: 48,
    height: 48,
    borderRadius: 30,
    marginBottom: 8,
  },
  categoryText: {
    fontFamily: 'SofiaProBold',
    color: '#000',
    textAlign: 'center',
    justifyContent: 'center',
  },
  categoryItemSelected: {
    backgroundColor: '#FF6C4F',
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 7,
  },
});
 
export default CategoryItem;