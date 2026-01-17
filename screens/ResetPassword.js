import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground, Alert } from 'react-native';
 
const ResetPasswordScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isFocused, setIsFocused] = useState(false);
 
  const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };
 
  const handleResetPassword = () => {
    if (!email) {
      setErrorMessage('Please enter email!');
    } else if (!validateEmail(email)) {
      setErrorMessage('Please enter a valid email!');
    } else {
      setErrorMessage('');
      console.log('Password reset email sent to:', email);
      Alert.alert('Successful', 'Password reset email sent!', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    }
  };
 
  return (
    <ImageBackground source={require('../images/loginBackgroud.png')} style={styles.background}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>{'<'}</Text>
      </TouchableOpacity>
      <View style={styles.container}>
        <Text style={styles.title}>Reset Password</Text>
        <Text style={styles.subtitle}>Please enter your email address to request a password reset</Text>
        <TextInput
          style={[
            styles.input,
            errorMessage ? styles.errorInput : null,
            isFocused ? styles.focusInput : null,
          ]}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
        <TouchableOpacity style={styles.resetButton} onPress={handleResetPassword}>
          <Text style={styles.resetButtonText}>Send New Password</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
};
 
const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 20,
  },
  backButtonText: {
    color: '#000',
    fontSize: 30,
  },
  container: {
    flex: 1,
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 130,
  },
  title: {
    fontSize: 28,
    fontFamily: 'SofiaProSemiBold',
    color: '#000',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    marginBottom: 25,
  },
  input: {
    borderWidth: 1,
    borderColor: 'gray',
    fontFamily: 'SofiaProLight',
    padding: 10,
    borderRadius: 5,
    marginBottom: 5,
    width: '100%',
  },
  focusInput: {
    borderColor: 'orange',
  },
  errorInput: {
    borderColor: 'red',
  },
  resetButton: {
    padding: 15,
    borderRadius: 27,
    backgroundColor: '#FF6C4F',
    alignItems: 'center',
    alignSelf: 'center',
    width: '60%',
    marginTop: 20,
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'SofiaProMedium',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginBottom: 10,
  },
});
 
export default ResetPasswordScreen;