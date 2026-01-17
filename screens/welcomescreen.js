import React from 'react';
import { View, ImageBackground, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
 
const WelcomeScreen = ({ navigation }) => {
  return (
    <ImageBackground source={require('../images/loginBg.png')} style={styles.background}>
        <TouchableOpacity style={styles.skipButton} onPress={() => navigation.navigate('Signup')}>
          <Text style={styles.skipButtonText}>Skip</Text>
        </TouchableOpacity>
        

        <View style={styles.textContainer}>
          <Text style={styles.welcomeText}>Welcome to</Text>
          <Text style={styles.title}>FoodHub</Text>
          <Text style={styles.description}>Your favourite foods delivered</Text>
          <Text style={styles.description1}>fast at your door.</Text>
        </View>
        <View style={styles.bottomContainer}>
        <View style={styles.signInWithContainer}>
            <View style={styles.line} />
            <Text style={styles.signInWithText}>Sign in with</Text>
            <View style={styles.line} />
        </View>
          <View style={styles.socialButtons}>
            <TouchableOpacity style={styles.socialButton}>
              <Image source={require('../images/faceboook.png')} style={styles.socialLogo} />
              <Text style={styles.socialButtonText}>FACEBOOK</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Image source={require('../images/google.png')} style={styles.socialLogo} />
              <Text style={styles.socialButtonText}>GOOGLE</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.emailButton} onPress={() => navigation.navigate('Login')}>
            <Text style={styles.emailButtonText}>Start with email or phone</Text>
          </TouchableOpacity>
          <View style={styles.signInContainer}>
            <Text style={styles.alreadyAccountText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.signInButtonText}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
    </ImageBackground>
  );
};
 
const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  skipButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: '#fff',
    borderRadius: 35,
    paddingVertical: 10,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 2, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  skipButtonText: {
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    color: '#f57007',
  },
  textContainer: {
    position: 'absolute',
    alignItems: 'flex-start',
    textAlign: 'left',
    top: 90,
    left: 20,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 52,
    // fontWeight: 'bold',
    fontFamily: 'SofiaProBold',
    color: '#000',
    marginTop: 80,
    padding: 10,
    marginBottom: 0,
  },
  title: {
    fontSize: 48,
    // fontWeight: 'bold',
    fontFamily: 'SofiaProBold',
    color: '#f57007',
    marginTop: -10,
    padding: 10,
  },
  description: {
    fontSize: 22,
    fontFamily: 'SofiaProSemiBold',
    color: '#grey',
    marginHorizontal: 20,
  },
  description1: {
    fontSize: 22,
    fontFamily: 'SofiaProSemiBold',
    color: '#gray',
    marginHorizontal: 20,
    marginBottom: -10,
  },
  bottomContainer: {
    alignItems: 'center',
    paddingHorizontal: 45,
    justifyContent: 'flex-end',
    flex: 1,
  },
  signInWithContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  signInWithText: {
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    color: '#fff',
    marginHorizontal: 25,
    textAlign: 'center',
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: 'grey',
    textAlign: 'center',
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '110%',
    marginBottom: 15,
    padding: 10,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginHorizontal: 5,
  },
  socialLogo: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  socialButtonText: {
    color: '#000',
    fontSize: 16,
    fontFamily: 'SofiaProSemiBold',
  },
  emailButton: {
    backgroundColor: '#5C5D6C',
    borderWidth: 1,
    borderColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 28,
    marginBottom: 10,
    padding: 10,
    marginHorizontal: 2,
  },
  emailButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'SofiaProMedium',
    textAlign: 'center',
  },
  signInContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  alreadyAccountText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    marginRight: 5,
  },
  signInButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    textDecorationLine: 'underline',
  },
});
 
export default WelcomeScreen;
