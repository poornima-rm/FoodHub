import React, { useEffect } from 'react';
import { View, Image, StyleSheet } from 'react-native';
 
const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Welcome');
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigation]);
 
  return (
    <View style={styles.container}>
      <Image source={require('../images/AppIcon1.png')} style={styles.logo} />
      <Image source={require('../images/Splash2.png')} style={styles.secondaryLogo} />
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f57007',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '30%',
    height: '20%',  
    resizeMode: 'contain',
    marginBottom: -10,
  },
  secondaryLogo: {
    width: '60%',
    // height: '30%', 
    resizeMode: 'contain',
  },
});
 
export default SplashScreen;