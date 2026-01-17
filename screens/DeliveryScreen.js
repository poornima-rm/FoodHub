import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const DeliveryScreen = () => {
  const navigation = useNavigation();
  const [fullName, setFullName] = useState('');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [street, setStreet] = useState('');
  const [focusedInput, setFocusedInput] = useState('');
 
  const handleFocus = (input) => {
    setFocusedInput(input);
  };
 
  const handleBlur = () => {
    setFocusedInput('');
  };
 
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* <Text style={[styles.icon, styles.shadow]}>&lt;</Text> */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>Add new address</Text>
      </View>
      <Text style={styles.label}>Full name</Text>
      <View style={[styles.inputContainer, styles.shadow]}>
        <TextInput
          style={[
            styles.input,
            { borderColor: focusedInput === 'fullName' ? '#FF6c47' : '#808080' },
          ]}
          placeholder="Full name"
          placeholderTextColor="#808080"
          value={fullName}
          onChangeText={setFullName}
          onFocus={() => handleFocus('fullName')}
          onBlur={handleBlur}
        />
      </View>
      <Text style={styles.label}>Mobile number</Text>
      <View style={[styles.inputContainer, styles.shadow]}>
        <TextInput
          style={[
            styles.input,
            { borderColor: focusedInput === 'mobileNumber' ? '#FF6c47' : '#808080' },
          ]}
          placeholder="Mobile number"
          placeholderTextColor="#808080"
          value={mobileNumber}
          onChangeText={setMobileNumber}
          onFocus={() => handleFocus('mobileNumber')}
          onBlur={handleBlur}
        />
      </View>
      <Text style={styles.label}>State</Text>
      <View style={[styles.selectContainer, { borderColor: focusedInput === 'state' ? '#FF6c47' : '#808080' }, styles.shadow]}>
        <TextInput
          style={styles.selectInput}
          placeholder="Select State"
          placeholderTextColor="#808080"
          value={state}
          onChangeText={setState}
          onFocus={() => handleFocus('state')}
          onBlur={handleBlur}
        />
        <Text style={styles.selectIcon}>&gt;</Text>
      </View>
      <Text style={styles.label}>City</Text>
      <View style={[styles.selectContainer, { borderColor: focusedInput === 'city' ? '#FF6c47' : '#808080' }, styles.shadow]}>
        <TextInput
          style={styles.selectInput}
          placeholder="Select City"
          placeholderTextColor="#808080"
          value={city}
          onChangeText={setCity}
          onFocus={() => handleFocus('city')}
          onBlur={handleBlur}
        />
        <Text style={styles.selectIcon}>&gt;</Text>
      </View>
      <Text style={styles.label}>Street (Include house number)</Text>
      <View style={[styles.inputContainer, styles.shadow]}>
        <TextInput
          style={[
            styles.input,
            { borderColor: focusedInput === 'street' ? '#FF6c47' : '#808080' },
          ]}
          placeholder="Street"
          placeholderTextColor="#808080"
          value={street}
          onChangeText={setStreet}
          onFocus={() => handleFocus('street')}
          onBlur={handleBlur}
        />
      </View>
      <TouchableOpacity style={styles.saveButton}>
        <Text style={styles.saveButtonText}>SAVE</Text>
      </TouchableOpacity>
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    top: 10,
  },
  backButton: {
    position: 'absolute',
    top: -20,
    left: 2,
    zIndex: 1,
    paddingHorizontal: 8,
    paddingVertical: 1,
    backgroundColor: 'white',
    borderRadius: 15,
    borderColor: '#f0f0f0',
    borderWidth: 2,
  },
  backButtonText: {
    color: '#000',
    marginTop: -2,
    fontSize: 30,
  },
  headerText: {
    fontSize: 19,
    fontFamily: 'SofiaProBold',
    marginLeft: 115,
    color: '#000',
    top: -10,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontFamily: 'SofiaProBold',
    marginLeft: 18,
    color: 'gray',
    top: 20,
  },
  inputContainer: {
    borderWidth: 0.4,
    borderColor: 'gray',
    borderRadius: 12,
    marginBottom: 15,
    marginHorizontal: 10,
    top: 20,
    backgroundColor: '#fff',
  },
  input: {
    padding: 16,
    fontWeight: 'bold',
  },
  selectContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    borderWidth: 0.4,
    borderRadius: 10,
    borderColor: 'gray',
    padding: 8,
    marginBottom: 15,
    marginHorizontal: 10,
    top: 20,
    backgroundColor: '#fff',
  },
  selectInput: {
    flex: 1,
    paddingRight: 30,
    borderWidth: 0,
    fontWeight: 'bold',
  },
  selectIcon: {
    position: 'absolute',
    right: 10,
    fontSize: 24,
    color: '#000',
  },
  saveButton: {
    backgroundColor: '#FF6C47',
    borderRadius: 30,
    padding: 20,
    alignItems: 'center',
    top: 80,
    marginHorizontal: 50,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 5,
  },
});
 
export default DeliveryScreen;