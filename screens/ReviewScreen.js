import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { RFValue } from 'react-native-responsive-fontsize';
import { moderateScale } from 'react-native-size-matters';

const ReviewScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Reviews</Text>
      </View>
      <TouchableOpacity style={styles.writeReviewContainer}>
        <Image
          source={require('../images/Prof.png')}
          style={styles.profileIcon}
        />
        <Text style={styles.writeReviewText}>Write your review...</Text>
      </TouchableOpacity>
 
      <View style={styles.reviewContainer}>
        <View style={styles.profileContainer}>
          <Image
            source={require('../images/pr1.jpg')}
            style={styles.profilePic}
          />
          <View style={styles.rating}>
            <Text style={styles.ratingText}>5.0</Text>
          </View>
        </View>
        <View style={styles.reviewContent}>
            <Text style={styles.name}>Ana Haung</Text>
            <Text style={styles.date}>25/06/2020</Text>
          <Text style={styles.reviewText}>
            Really convenient and the points system helps benefit loyalty. Some mild glitches here and there, but nothing too egregious. Obviously needs to roll out to more remote.
          </Text>
        </View>
      </View>
 
      <View style={styles.reviewContainer}>
        <View style={styles.profileContainer}>
          <Image
            source={require('../images/pr2.jpg')}
            style={styles.profilePic}
          />
          <View style={styles.rating2}>
            <Text style={styles.ratingText}>4.5</Text>
          </View>
        </View>
        <View style={styles.reviewContent}>
            <Text style={styles.name}>Gonela Solom</Text>
            <Text style={styles.date}>22/06/2020</Text>
          <Text style={styles.reviewText}>
            Been a life saver for keeping our sanity during the pandemic, although they could improve some of their UI and how they handle specials as it often is unclear how to use them or everything is sold out so fast it feels a bit bait and switch. Still I\'d be stir crazy and losing track of days without so..
          </Text>
        </View>
      </View>
 
      <View style={styles.reviewContainer}>
        <View style={styles.profileContainer}>
          <Image
            source={require('../images/pr3.jpg')}
            style={styles.profilePic}
          />
          <View style={styles.rating3}>
            <Text style={styles.ratingText}>2.5</Text>
          </View>
        </View>
        <View style={styles.reviewContent}>
            <Text style={styles.name}>Brian C</Text>
            <Text style={styles.date}>21/06/2020</Text>
          <Text style={styles.reviewText}>
            Got an intro offer of 50% off first order that did not work..... I have scaled the app to find a contact us button but only a spend with us button available.
          </Text>
        </View>
      </View>
 
      <View style={styles.reviewContainer}>
        <View style={styles.profileContainer}>
          <Image
            source={require('../images/pr4.jpg')}
            style={styles.profilePic}
          />
          <View style={styles.rating4}>
            <Text style={styles.ratingText}>4.7</Text>
          </View>
        </View>
        <View style={styles.reviewContent}>
            <Text style={styles.name}>Helsmar E</Text>
            <Text style={styles.date}>20/06/2020</Text>
            <Text style={styles.reviewText}>
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: moderateScale(20),
    backgroundColor: '#fff',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateScale(20),
  },
  backButton: {
    position: 'absolute',
    top: 5,
    left: 1,
    zIndex: 1,
    paddingHorizontal: 5,
    paddingVertical: -1,
    backgroundColor: 'white',
    borderRadius: moderateScale(15),
    borderColor: '#f0f0f0',
    borderWidth: 2,
    marginBottom: 25,
  },
  backButtonText: {
    color: '#000',
    marginTop: -2,
    fontSize: 30,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: RFValue(22),
    top: 11,
    fontFamily: 'SofiaProBold',
    color: '#000',
    marginBottom: 25,
  },
  writeReviewContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    width: '90%',
    left: 11,
    backgroundColor: '#fff',
    borderRadius: 13,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 35,
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  writeReviewText: {
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    color: 'gray',
  },
  reviewContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    marginLeft: 11,
  },
  profileContainer: {
    position: 'relative',
  },
  profilePic: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  rating: {
    position: 'absolute',
    bottom: 110,
    right: -5,  
    backgroundColor: 'orange',
    padding: 5,
    paddingVertical: 0,
    paddingHorizontal: 2,
    borderRadius: 7,
  },
  rating2: {
    position: 'absolute',
    bottom: 185,
    right: -5,  
    backgroundColor: 'orange',
    padding: 5,
    paddingVertical: 0,
    paddingHorizontal: 2,
    borderRadius: 7,
  },
  rating3: {
    position: 'absolute',
    bottom: 110,
    right: -5,  
    backgroundColor: 'orange',
    padding: 5,
    paddingVertical: 0,
    paddingHorizontal: 2,
    borderRadius: 7,
  },
  rating4: {
    position: 'absolute',
    bottom: 65,
    right: -5,  
    backgroundColor: 'orange',
    padding: 5,
    paddingVertical: 0,
    paddingHorizontal: 2,
    borderRadius: 7,
  },
  ratingText: {
    color: '#fff',
    fontFamily: 'SofiaProMedium',
  },
  reviewContent: {
    flex: 1,
    marginLeft: 15,
  },
  name: {
    fontSize: 17,
    fontFamily: 'SofiaProBold',
    color: '#000',
  },
  date: {
    color: 'gray',
    fontFamily: 'SofiaProMedium',
  },
  reviewText: {
    fontFamily: 'SofiaProMedium',
    fontSize: 16,
    marginTop: 19,
    marginLeft: -55,
    lineHeight: 25,
  },
});
 
export default ReviewScreen;