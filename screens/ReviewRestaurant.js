import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AirbnbRating } from 'react-native-ratings';
 
const ReviewRestaurantScreen = () => {
  const navigation = useNavigation();
  const [reviewText, setReviewText] = useState('');
 
  return (
    <View style={styles.container}>
      <TouchableOpacity style={[styles.arrowButton, styles.shadow]} onPress={() => navigation.goBack()}>
          <Text style={styles.arrowText}>{'<'}</Text>
      </TouchableOpacity>
      <Image
        source={require('../images/revrest.png')} 
        style={[styles.image, styles.shadow]}
      />
      <Text style={styles.questionText}>How was your last order from Pizza Hut ?</Text>
      <Text style={styles.goodText}>Good</Text>
      <AirbnbRating
        count={5}
        defaultRating={4}
        size={30}
        showRating={false}
        selectedColor="#f1c40f"
        unSelectedColor="#d3d3d3"
      />
      <TextInput
        style={styles.textInput}
        placeholder="Write"
        value={reviewText}
        onChangeText={setReviewText}
      />
      <TouchableOpacity style={styles.submitButton}>
        <Text style={styles.submitButtonText}>SUBMIT</Text>
      </TouchableOpacity>
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    alignItems: 'center'
  },
  arrowButton: {
    position: 'absolute',
    left: 25,
    top: 35,
    paddingHorizontal: 10,
    paddingVertical: 2,
    backgroundColor: 'white',
    padding: 7,
    borderRadius: 10,
  },
  arrowText: {
    fontSize: 28,
    color: '#000',
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginVertical: 100,
    borderRadius: 30,
    // alignItems: 'center',
    // justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
    margin: 10,
   
  },
  questionText: {
    fontSize: 28,
    fontFamily: 'SofiaProMedium',
    color: '#000',
    textAlign: 'center',
    marginTop: -60,
    marginBottom: 60
  },
  goodText: {
    fontSize: 28,
    fontFamily: 'SofiaProMedium',
    color: '#FF6C4F',
    textAlign: 'center',
    marginTop: -40,
    marginBottom: 0,
  },
  textInput: {
    color: 'gray',
    fontFamily: 'SofiaProLight',
    width: '90%',
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#d3d3d3',
    marginTop: 60,
    paddingHorizontal: 10
  },
  submitButton: {
    backgroundColor: '#FF6C4F',
    padding: 14,
    borderRadius: 25,
    marginTop: 260,
    width: '85%',
    alignItems: 'center'
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'SofiaProMedium',
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 4,
  },
});
 
export default ReviewRestaurantScreen;