import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
 
const CustomDrawerContent = (props) => {
  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.profileContainer}>
        <Image source={require('../images/Prof.png')} style={styles.profileImage} />
        <Text style={styles.name}>Farion Wick</Text>
        <Text style={styles.email}>farionwick@gmail.com</Text>
      </View>
      <View style={styles.menuItemsContainer}>
        <TouchableOpacity style={styles.menuItem} onPress={() => props.navigation.navigate('Orders')}>
          <Image source={require('../images/Document.png')} style={styles.menuIcon} />
          <Text style={styles.menuText}>My Orders</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => props.navigation.navigate('Profile')}>
          <Image source={require('../images/Profile.png')} style={styles.menuIcon} />
          <Text style={styles.menuText}>My Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => props.navigation.navigate('Delivery')}>
          <Image source={require('../images/location.png')} style={styles.menuIcon} />
          <Text style={styles.menuText}>Delivery Address</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => props.navigation.navigate('PaymentMethods')}>
          <Image source={require('../images/Wallet.png')} style={styles.menuIcon} />
          <Text style={styles.menuText}>Payment Methods</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => props.navigation.navigate('ContactUs')}>
          <Image source={require('../images/Message.png')} style={styles.menuIcon} />
          <Text style={styles.menuText}>Contact Us</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => props.navigation.navigate('Settings')}>
          <Image source={require('../images/Setting.png')} style={styles.menuIcon} />
          <Text style={styles.menuText}>Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={() => props.navigation.navigate('HelpFAQs')}>
          <Image source={require('../images/Helps.png')} style={styles.menuIcon} />
          <Text style={styles.menuText}>Helps & FAQs</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.logoutButton} onPress={() => { /* Add logout functionality */ }}>
        <Image source={require('../images/logout.png')} style={styles.logoutIcon} />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
};
 
const styles = StyleSheet.create({
  profileContainer: {
    padding: 20,
    alignItems: 'center',
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  name: {
    fontSize: 24,
    fontFamily: 'SofiaProBold',
    marginVertical: 10,
  },
  email: {
    fontSize: 14,
    fontFamily: 'SofiaProMedium',
    color: 'gray',
  },
  menuItemsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
  },
  menuIcon: {
    width: 24,
    height: 24,
    marginRight: 15,
  },
  menuText: {
    fontSize: 16,
    fontFamily: 'SofiaProMedium',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6C4F',
    paddingVertical: 10,
    borderRadius: 25,
    alignSelf: 'center',
    marginTop: 170,
    marginBottom: 30,
    width: '50%',
},
  logoutText: {
    alignItems: 'center',
    fontSize: 18,
    marginLeft: 10,
    fontFamily: 'SofiaProMedium',
    color: '#fff',
  },
  logoutIcon: {
    width: 20,
    height: 20,
    marginLeft: 12,
  },
});
 
export default CustomDrawerContent;