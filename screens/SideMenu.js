import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
 
const SideMenu = () => {
  const navigation = useNavigation();
 
  return (
    <View style={styles.container}>
      <View style={styles.profileContainer}>
        <Image source={require('../images/Prof.png')} style={styles.profileImage} />
        <Text style={styles.profileName}>Farion Wick</Text>
        <Text style={styles.profileEmail}>farionwick@gmail.com</Text>
      </View>
      <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Orders')}>
        <Text style={styles.menuText}>My Orders</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Profile')}>
        <Text style={styles.menuText}>My Profile</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('DeliveryAddress')}>
        <Text style={styles.menuText}>Delivery Address</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('PaymentMethods')}>
        <Text style={styles.menuText}>Payment Methods</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('ContactUs')}>
        <Text style={styles.menuText}>Contact Us</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Settings')}>
        <Text style={styles.menuText}>Settings</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Help')}>
        <Text style={styles.menuText}>Helps & FAQs</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.logoutButton} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 8,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  profileEmail: {
    fontSize: 14,
    color: 'gray',
  },
  menuItem: {
    paddingVertical: 15,
    borderBottomColor: '#f0f0f0',
    borderBottomWidth: 1,
  },
  menuText: {
    fontSize: 16,
  },
  logoutButton: {
    marginTop: 'auto',
    paddingVertical: 15,
    backgroundColor: '#ff6c4f',
    alignItems: 'center',
    borderRadius: 5,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
  },
});
 
export default SideMenu;