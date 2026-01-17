import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
 
const RatingScreen = ({ navigation }) => {
  const [rating, setRating] = useState(0);
 
  const handleRating = (newRating) => {
    setRating(newRating);
  };
 
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>{"<"}</Text>
        </TouchableOpacity>
      <Image source={require('../images/pizzabg.png')} style={styles.mainImage} />
      <TouchableOpacity style={[styles.imageContainer,styles.shadow]}>
       
        <Image source={require('../images/pizzalogo.jpg')} style={[styles.middleImage,styles.shadow]} />
          <Image source={require('../images/tickk.png')} style={styles.tickImage} />
      </TouchableOpacity>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Pizza Hut</Text>
      </View>
      <Text style={styles.subtitle}>4102 Pretty View Lanenda</Text>
      <Text style={styles.orderStatus}>. Order Delivered</Text>
      <Text style={styles.rateText}>Please Rate Delivery Service</Text>
      <Text style={styles.ratingText}>Good</Text>
       <View style={styles.starContainer}>
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity key={star} onPress={() => handleRating(star)}>
            <Text style={styles.star}>{rating >= star ? '★' : '☆'}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TextInput
        style={styles.reviewInput}
        placeholder="Write a review"
        multiline
      />
      <TouchableOpacity style={[styles.submitButton,styles.shadow]}>
        <Text style={styles.submitButtonText}>SUBMIT</Text>
      </TouchableOpacity>
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  backButton: {
    position: 'absolute',
    top: 26,
    left: 35,
    zIndex: 1,
    backgroundColor: '#fff',
    padding: 5,
    borderRadius: 14,
    marginHorizontal:10,
    paddingHorizontal:11,
  },
  backButtonText: {
    fontSize: 32,
    color:'#000',
  },
  mainImage: {
    width: '95%',
    height: 200,
    resizeMode: 'cover',
    left:10,
    borderRadius:20,
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: -40,
  },
  middleImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#fff',
 
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 17,
  },
  title: {
    fontSize: 25,
    fontFamily:'SofiaProBold',
    color:'#000',
  },
  tickImage: {
      width: 16,
    height: 16,
   marginRight:-70,
    marginTop: -20,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 4,
     fontFamily:'SofiaProMedium',
     
  },
  orderStatus: {
    fontSize: 16,
    textAlign: 'center',
    color: 'green',
    marginTop: 4,
  },
  rateText: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 16,
     fontFamily:'SofiaProBold',
    color:'#000',
  },
  ratingText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 8,
      fontFamily:'SofiaProBold',
    color:'#ff6c47',
  },
  starContainer: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  star: {
    fontSize: 60,
    color: '#FFD700',
    marginHorizontal: 6,
    left:20,
  },
  reviewInput: {
    borderWidth: 1,
    borderColor: '#d3d3d3',
    borderRadius: 8,
    marginTop: 16,
    padding: 10,
    height: 160,
    marginHorizontal:20,
    textAlignVertical: 'top',
 
  },
  submitButton: {
    backgroundColor: '#FF6c47',
    padding: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 40,
    marginHorizontal:70,
  },
  submitButtonText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: 'bold',
  },
   shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 4,
  },
});
 
export default RatingScreen;