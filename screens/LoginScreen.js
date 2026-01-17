import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground, Image } from 'react-native';
 
const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState({ email: '', password: '' });
  const [isFocused, setIsFocused] = useState({ email: false, password: false });
  const [showPassword, setShowPassword] = useState(false);
 
  const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };
 
  const handleLogin = () => {
    let errors = { email: '', password: '' };
 
    if (!email) {
     errors.email = 'Please enter email!';
    } else if (!validateEmail(email)) {
      errors.email = 'Please enter a valid email!';
    }
 
    if (!password) {
      errors.password = 'Please enter password!';
    } else if (password.length < 6) {
      errors.password = 'Password should be at least 6 characters!';
    }
 
    setErrorMessage(errors);
 
if (!errors.email && !errors.password) {
      navigation.navigate('Home');
    }
  };
 
  return (
    <ImageBackground source={require('../images/loginBackgroud.png')} style={styles.background}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>{'<'}</Text>
      </TouchableOpacity>
 
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Login</Text>
 
          <Text style={styles.heading}>E-mail</Text>
          <TextInput
            style={[styles.input, isFocused.email && styles.focusInput, errorMessage.email ? styles.errorInput : null]}
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            onFocus={() => setIsFocused({ ...isFocused, email: true })}
            onBlur={() => setIsFocused({ ...isFocused, email: false })}
          />
          {errorMessage.email ? <Text style={styles.errorText}>{errorMessage.email}</Text> : <Text style={styles.errorText}> </Text>}
 
          <Text style={styles.heading}>Password</Text>
          <View
            style={[
              styles.passwordContainer,
              isFocused.password && styles.focusInput,
              errorMessage.password ? styles.errorInput : null,
            ]}
          >
            <TextInput
              style={[styles.passwordInput, isFocused.password && styles.focusInput]}
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              onFocus={() => setIsFocused({ ...isFocused, password: true })}
              onBlur={() => setIsFocused({ ...isFocused, password: false })}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
              <Image source={require('../images/eye.png')} style={styles.eyeIcon} />
            </TouchableOpacity>
          </View>
          {errorMessage.password ? <Text style={styles.errorText}>{errorMessage.password}</Text> : <Text style={styles.errorText}> </Text>}
 
          <TouchableOpacity onPress={() => navigation.navigate('ResetPassword')} style={styles.forgotPasswordButton}>
            <Text style={styles.forgotPasswordText}>Forgot password?</Text>
          </TouchableOpacity>
 
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>LOGIN</Text>
          </TouchableOpacity>
 
          <View style={styles.signUpContainer}>
            <Text style={styles.signUpText}>Don't have an account?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
              <Text style={styles.signUpButtonText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
 
        <View style={styles.signInOptionsContainer}>
          <View style={styles.signInWithContainer}>
            <View style={styles.line} />
            <Text style={styles.signInWithText}>Sign in with</Text>
            <View style={styles.line} />
          </View>
          <View style={styles.socialButtonsContainer}>
            <TouchableOpacity style={[styles.socialButton, styles.shadow]}>
              <Image source={require('../images/faceboook.png')} style={styles.socialLogo} />
              <Text style={styles.socialButtonText}>FACEBOOK</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.socialButton, styles.shadow]}>
              <Image source={require('../images/google.png')} style={styles.socialLogo} />
              <Text style={styles.socialButtonText}>GOOGLE</Text>
            </TouchableOpacity>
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
  backButton: {
    position: 'absolute',
    top: 30,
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
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  container: {
    width: '100%',
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontFamily: 'SofiaProSemiBold',
    color: '#000',
    marginBottom: 30,
  },
  heading: {
    fontSize: 16,
    color: 'grey',
    fontFamily: 'SofiaProMedium',
    marginBottom: 5,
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
    fontFamily: 'SofiaProMedium',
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
  },
  passwordInput: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
  },
  eyeButton: {
    padding: 10,
  },
  eyeIcon: {
    width: 24,
    height: 24,
  },
  focusInput: {
    borderColor: 'orange',
  },
  errorInput: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    marginBottom: 10,
  },
  forgotPasswordButton: {
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 10,
    alignSelf: 'center',
  },
  forgotPasswordText: {
    color: '#FF6C4F',
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
  },
  loginButton: {
    alignItems: 'center',
    backgroundColor: '#FF6C4F',
    paddingVertical: 15,
    borderRadius: 35,
    alignSelf: 'center',
    marginTop: 10,
    marginBottom: 30,
    width: '60%',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'SofiaProBold',
  },
  signUpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  signUpText: {
    color: '#000',
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    marginRight: 5,
  },
  signUpButtonText: {
    color: '#FF6C4F',
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
  },
  signInOptionsContainer: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 37,
  },
  signInWithContainer: {
      flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  signInWithText: {
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    color: '#000',
    marginHorizontal: 15,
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
    alignItems: 'center',
    backgroundColor: '#fff',
    borderColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginHorizontal: 10,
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
 
export default LoginScreen;