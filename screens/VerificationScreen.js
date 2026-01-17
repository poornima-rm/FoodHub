import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground, Alert } from 'react-native';
 
const VerificationScreen = ({ navigation }) => {
  const [code, setCode] = useState(['', '', '', '']);
  const [isFocused, setIsFocused] = useState([-1, -1, -1, -1]);
  const inputs = useRef([]);
 
  const handleChangeText = (index, value) => {
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
 
    if (value && index < inputs.current.length - 1) {
      inputs.current[index + 1].focus();
    }
 
    if (index === 3 && value) {
      const fullCode = newCode.join('');
      if (fullCode.length === 4) {
        Alert.alert('Success', 'Your code is verified', [
          { text: 'OK', onPress: () => navigation.navigate('Home') },
        ]);
      }
    }
  };
 
  const handleFocus = (index) => {
    const newFocus = isFocused.map((f, i) => (i === index ? 1 : -1));
    setIsFocused(newFocus);
  };
 
  const handleBlur = () => {
    setIsFocused([-1, -1, -1, -1]);
  };
 
  return (
    <ImageBackground source={require('../images/loginBackgroud.png')} style={styles.background}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>{'<'}</Text>
      </TouchableOpacity>
      <View style={styles.container}>
        <Text style={styles.title}>Verification Code</Text>
        <Text style={styles.subTitle}>Please type the verification code sent to hemapriya04@gmail.com</Text>
        <View style={styles.codeContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              style={[
                styles.codeInput,
                isFocused[index] === 1 && styles.focusInput,
              ]}
              maxLength={1}
              keyboardType="number-pad"
              value={digit}
              onChangeText={(value) => handleChangeText(index, value)}
              onFocus={() => handleFocus(index)}
              onBlur={handleBlur}
            />
          ))}
        </View>
        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>I don't receive a code!</Text>
          <TouchableOpacity style={styles.resendButton}>
            <Text style={styles.resendLink}>Please resend</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
};
 
const styles = StyleSheet.create({
  background: {
    flex: 1,
    alignItems: 'center',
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
    alignItems: 'center',
    padding: 10,
    paddingHorizontal: 20,
    paddingTop: 90,
    textAlign: 'left',
    marginRight: 20,
  },
  title: {
    fontSize: 32,
    fontFamily: 'SofiaProBold',
    color: '#000',
    marginTop: 90,
    marginBottom: 15,
  },
  subTitle: {
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
    color: 'grey',
    marginBottom: 20,
    textAlign: 'left',
    left: 0,
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 40,
    alignSelf: 'flex-start',
    marginLeft: 20,
  },
  codeInput: {
    backgroundColor: '#fff',
    padding: 15,
    borderWidth: 1,
    borderColor: 'grey',
    borderRadius: 10,
    marginHorizontal: 15,
    textAlign: 'center',
    fontSize: 24,
    width: 60,
    height: 60,
    color: '#FFC67F',
  },
  focusInput: {
    borderColor: 'orange',
  },
  resendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resendText: {
    color: '#000',
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
  },
  resendButton: {
    marginLeft: 5,
  },
  resendLink: {
    color: '#FF6C4F',
    fontSize: 16,
  },
});
 
export default VerificationScreen;