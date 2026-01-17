import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, ImageBackground } from 'react-native';
 
const SignUpScreen = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState({ fullName: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);
 
  const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };
 
  const handleSignUp = () => {
    let errors = { fullName: '', email: '', password: '' };
 
    if (!fullName) {
      errors.fullName = 'Please enter name!';
    }
 
    if (!validateEmail(email)) {
      errors.email = 'Please enter a valid email!';
    }
 
    if (!password) {
      errors.password = 'Please enter password!';
    } else if (password.length < 6) {
      errors.password = 'Password should be at least 6 characters!';
    }
 
    setErrorMessage(errors);
    if (!errors.fullName && !errors.email && !errors.password) {
      navigation.navigate('Verification');
    }
  };
 
  return (
    <ImageBackground source={require('../images/loginBackgroud.png')} style={styles.background}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Sign Up</Text>
 
          <Text style={styles.heading}>Full Name</Text>
          <TextInput
            style={[
              styles.input,
              errorMessage.fullName ? styles.errorInput : null,
              focusedInput === 'fullName' ? styles.focusedInput : null,
            ]}
            placeholder="Full Name"
            value={fullName}
            onChangeText={setFullName}
            onFocus={() => setFocusedInput('fullName')}
            onBlur={() => setFocusedInput(null)}
          />
          {errorMessage.fullName ? <Text style={styles.errorText}>{errorMessage.fullName}</Text> : null}
 
          <Text style={styles.heading}>E-mail</Text>
          <TextInput
            style={[
              styles.input, errorMessage.email ? styles.errorInput : null,
              focusedInput === 'email' ? styles.focusedInput : null,
            ]}
            placeholder="E-mail"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            onFocus={() => setFocusedInput('email')}
            onBlur={() => setFocusedInput(null)}
          />
          {errorMessage.email ? <Text style={styles.errorText}>{errorMessage.email}</Text> : null}
 
          <Text style={styles.heading}>Password</Text>
          <View
            style={[
              styles.passwordContainer,
              errorMessage.password ? styles.errorInput : null,
              focusedInput === 'password' ? styles.focusedInput : null,
            ]}
          >
            <TextInput
              style={styles.passwordInput}
              placeholder="Password"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              onFocus={() => setFocusedInput('password')}
              onBlur={() => setFocusedInput(null)}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
              <Image source={require('../images/eye.png')} style={styles.eyeIcon} />
            </TouchableOpacity>
          </View>
          {errorMessage.password ? <Text style={styles.errorText}>{errorMessage.password}</Text> : <Text style={styles.errorText}> </Text>}
 
          <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
            <Text style={styles.signUpButtonText}>SIGN UP</Text>
          </TouchableOpacity>
 
          <View style={styles.loginContainer}>
            <Text style={styles.alreadyAccountText}>Already have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginButtonText}>Login</Text>
            </TouchableOpacity>
          </View>
 
          <View style={styles.signInOptionsContainer}>
            <View style={styles.signInWithContainer}>
              <View style={styles.line} />
              <Text style={styles.signInWithText}>Sign up with</Text>
              <View style={styles.line} />
            </View>
 
            <View style={styles.socialButtonsContainer}>
              <TouchableOpacity style={styles.socialButton}>
                <Image source={require('../images/faceboook.png')} style={styles.socialLogo} />
                <Text style={styles.socialButtonText}>FACEBOOK</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}>
                <Image source={require('../images/google.png')} style={styles.socialLogo} />
                <Text style={styles.socialButtonText}>GOOGLE</Text>
              </TouchableOpacity>
            </View>
          </View>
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
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  container: {
    width: '100%',
    padding: 20,
  },
  title: {
    marginTop: 70,
    fontSize: 36,
    fontFamily: 'SofiaProSemiBold',
    color: '#000',
    marginBottom: 30,
    left: 0,
  },
  heading: {
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    color: '#000',
    marginBottom: 15,
  },
  errorInput: {
    borderColor: 'red',
  },
  focusedInput: {
    borderColor: 'orange',
  },
  errorText: {
    color: 'red',
    fontFamily: 'SofiaProLight',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    fontSize: 16,
    fontFamily: 'SofiaProLight',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    fontSize: 16,
    fontFamily: 'SofiaProLight',
  },
  passwordInput: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    fontFamily: 'SofiaProLight',
  },
  eyeButton: {
    padding: 15,
  },
  eyeIcon: {
    width: 20,
    height: 20,
  },
  signUpButton: {
    alignItems: 'center',
    backgroundColor: '#FF6C4F',
    paddingVertical: 15,
    borderRadius: 35,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 50,
    width: '60%',
  },
  signUpButtonText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'SofiaProSemiBold',
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 80,
  },
  alreadyAccountText: {
    color: '#000',
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    marginRight: 5,
  },
  loginButtonText: {
    color: '#FF6C4F',
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
  },
  signInOptionsContainer: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  signInWithContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  signInWithText: {
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    color: '#000',
    marginHorizontal: 10,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: 'grey',
  },
  socialButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '110%',
  },
  socialButton: {
    flexDirection: 'row',
    alignSelf: 'center',
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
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
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});
 
export default SignUpScreen;