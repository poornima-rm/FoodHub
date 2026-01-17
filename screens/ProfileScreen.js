import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ImageBackground, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { launchImageLibrary } from 'react-native-image-picker';
 
const ProfileScreen = () => {
  const navigation = useNavigation();
  const [fullName, setFullName] = useState('Evan Zanders');
  const [email, setEmail] = useState('evanzanders@gmail.com');
  const [phoneNumber, setPhoneNumber] = useState('+1 (783) 0986 8786');
  const [profileImage, setProfileImage] = useState(require('../images/Prof.png'));
 
  const [focusedInput, setFocusedInput] = useState(null);
 
  const chooseImage = () => {
    const options = {
      mediaType: 'photo',
      quality: 1,
    };
 
    launchImageLibrary(options, response => {
      if (response.assets && response.assets.length > 0) {
        const source = { uri: response.assets[0].uri };
        setProfileImage(source);
      }
    });
  };
 
  return (
    <ImageBackground source={require('../images/loginBackgroud.png')} style={styles.background}>
    <View style={styles.container}>
      <TouchableOpacity style={[styles.backButton, styles.shadow]} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>{'<'}</Text>
      </TouchableOpacity>
      <View style={styles.profileImageContainer}>
        <Image source={profileImage} style={styles.profileImage} />
        <TouchableOpacity onPress={chooseImage} style={styles.cameraIconContainer}>
          <Image source={require('../images/cam.jpg')} style={styles.cameraIcon} />
        </TouchableOpacity>
      </View>
      <Text style={styles.profileName}>Evan Zanders</Text>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Full name</Text>
        <TextInput
          style={[
            styles.input,
            focusedInput === 'fullName' && styles.inputFocus,
            { backgroundColor: focusedInput === 'fullName' ? '#f0f0f0' : '#fff' },
          ]}
          value={fullName}
          onChangeText={setFullName}
          onFocus={() => setFocusedInput('fullName')}
          onBlur={() => setFocusedInput(null)}
        />
      </View>
      <View style={[styles.inputContainer, styles.shadow]}>
        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={[
            styles.input,
            focusedInput === 'email' && styles.inputFocus,
            { backgroundColor: focusedInput === 'email' ? '#f0f0f0' : '#fff' },
          ]}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          onFocus={() => setFocusedInput('email')}
          onBlur={() => setFocusedInput(null)}
        />
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={[
            styles.input,
            focusedInput === 'phoneNumber' && styles.inputFocus,
            { backgroundColor: focusedInput === 'phoneNumber' ? '#f0f0f0' : '#fff' },
          ]}
          value={phoneNumber}
          onChangeText={setPhoneNumber}
          keyboardType="phone-pad"
          onFocus={() => setFocusedInput('phoneNumber')}
          onBlur={() => setFocusedInput(null)}
        />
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
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  // container: {
  //   flex: 1,
  //   alignItems: 'center',
  //   backgroundColor: '#fff',
    // paddingTop: 50,
    // paddingHorizontal: 20,
  // },
  
  backButton: {
    position: 'absolute',
    top: -190,
    left: 10,
    zIndex: 1,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  backButtonText: {
    color: '#000',
    fontSize: 30,
  },
  profileImageContainer: {
    position: 'relative',
  },
  profileImage: {
    borderRadius: 50,
    width: 100,
    height: 100,
    top: -120,
    left: 143,
  },
  cameraIconContainer: {
    position: 'absolute',
    top: -45,
    bottom: 0,
    right: 155,
    width: 30,
    height: 30,
    backgroundColor: '#fff',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
  cameraIcon: {
    width: 20,
    height: 20,
  },
  profileName: {
    fontSize: 20,
    top: -95,
    left: 130,
    fontFamily: 'SofiaProBold',
  },
  inputContainer: {
    width: '80%',
    top: -60,
    right: 80,
  },
  label: {
    marginBottom: 9,
    left: 94,
    fontFamily: 'SofiaProMedium',
  },
  input: {
    left: 80,
    width: 380,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    marginBottom: 15,
    marginHorizontal: 10,
    padding: 11,
    backgroundColor: '#fff',
    fontFamily: 'SofiaProBold',
  },
  inputFocus: {
    borderColor: 'orange',
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 5,
  },

});
 
export default ProfileScreen;