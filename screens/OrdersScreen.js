import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
 
const OrdersScreen = () => {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [trackOrder, setTrackOrder] = useState(false);
  const [cancelOrder, setCancelOrder] = useState(false);
  const [rate, setRate] = useState(false);
  const [reorder, setReorder] = useState(false);
 
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={[styles.backButton, styles.shadow]} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>My Orders</Text>
        <Image source={require('../images/Prof.png')} style={styles.profileImage} />
      </View>
 
      <View style={styles.tabContainer}>
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'Upcoming' && styles.activeTab]}
            onPress={() => setActiveTab('Upcoming')}
          >
            <Text style={[styles.tabText, activeTab === 'Upcoming' && styles.activeTabText]}>Upcoming</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'History' && styles.activeTab]}
            onPress={() => setActiveTab('History')}
          >
            <Text style={[styles.tabText, activeTab === 'History' && styles.activeTabText]}>History</Text>
          </TouchableOpacity>
        </View>
      </View>
 
      {activeTab === 'Upcoming' && (
        <View style={[styles.orderContainer, styles.shadow]}>
          <Image source={require('../images/starbucks.jpg')} style={styles.orderImage} />
          <View style={styles.orderDetails}>
            <Text style={styles.orderItems}>3 Items</Text>
            <View style={styles.orderHeader}>
              <Text style={styles.orderTitle}>Starbuck</Text>
              <Image source={require('../images/tickk.png')} style={styles.nameIcon1} />
              <Text style={styles.orderNumber}>#264100</Text>
            </View>
            <View style={styles.estimatedTimeContainer}>
              <Text style={styles.estimatedTimeText}>Estimated Arrival</Text>
              <Text style={styles.estimatedTime}>25 <Text style={styles.estimatedTimeSmall}>min</Text></Text>
            </View>
            <Text style={styles.foodStatus1}>Now</Text>
            <Text style={styles.foodStatus}>Food on the way</Text>
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, cancelOrder && styles.activeButton]}
                onPress={() => setCancelOrder(!cancelOrder)}
              >
                <Text style={[styles.buttonText, cancelOrder && styles.activeButtonText]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, trackOrder && styles.activeButton]}
                onPress={() => setTrackOrder(!trackOrder)}
              >
                <Text style={[styles.buttonText, trackOrder && styles.activeButtonText]}>Track Order</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
 
      <Text style={styles.lastedOrdersText}>Lasted Orders</Text>
 
      <View style={[styles.orderContainer, styles.shadow]}>
        <Image source={require('../images/Froz.jpg')} style={styles.orderImage} />
        <View style={styles.orderDetails}>
          <View style={styles.orderHeader}>
          <Text style={styles.orderInfo}>20 Jun, 10:30 • 3 Items</Text>
            <Text style={styles.orderTitle1}>Jimmy John's</Text>
            <Image source={require('../images/tickk.png')} style={styles.nameIcon} />
            <Text style={styles.orderPrice}>$17.10</Text>
          </View>
          {/* <Text style={styles.orderInfo}>20 Jun, 10:30 • 3 Items</Text> */}
          <Text style={styles.orderDelivered}><Text style={styles.dot}>•</Text> Order Delivered</Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, rate && styles.activeButton]}
              onPress={() => setRate(!rate)}
            >
              <Text style={[styles.buttonText, rate && styles.activeButtonText]}>Rate</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, reorder && styles.activeButton]}
              onPress={() => setReorder(!reorder)}
            >
              <Text style={[styles.buttonText, reorder && styles.activeButtonText]}>Re-order</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
 
      <View style={[styles.orderContainer, styles.shadow]}>
        <Image source={require('../images/subway.jpg')} style={styles.orderImage} />
        <View style={styles.orderDetails}>
          <View style={styles.orderHeader}>
          <Text style={styles.orderInfo}>19 Jun, 11:50 • 2 Items</Text>
            <Text style={styles.orderTitle2}>Subway</Text>
            <Image source={require('../images/tickk.png')} style={styles.nameIcon2} />
            <Text style={styles.orderPrice1}>$20.50</Text>
          </View>
          {/* <Text style={styles.orderInfo}>19 Jun, 11:50 • 2 Items</Text> */}
          <Text style={styles.orderDelivered}><Text style={styles.dot}>•</Text> Order Delivered</Text>
          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={[styles.button, rate && styles.activeButton]}
              onPress={() => setRate(!rate)}
            >
              <Text style={[styles.buttonText, rate && styles.activeButtonText]}>Rate</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, reorder && styles.activeButton]}
              onPress={() => setReorder(!reorder)}
            >
              <Text style={[styles.buttonText, reorder && styles.activeButtonText]}>Re-order</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  backButton: {
    position: 'absolute',
    top: 1,
    left: 20,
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
  title: {
    fontSize: 20,
    fontFamily: 'SofiaProBold',
    color: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    left: 130,
    top: -16,
  },
  profileButton: {
    padding: 8,
  },
  profileImage: {
    width: 47,
    height: 47,
    borderRadius: 20,
    top: -16,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: 16,
    marginTop: 5,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderColor: '#f0f0f0',
    borderWidth: 2,
    borderRadius: 25,
  },
  tabButton: {
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 25,
  },
  activeTab: {
    backgroundColor: '#FF6C4F',
  },
  tabText: {
    color: '#FF6C4F',
    fontFamily: 'SofiaProMedium',
  },
  activeTabText: {
    color: '#fff',
  },
  orderContainer: {
    flexDirection: 'row',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
    marginHorizontal: 24,
    marginVertical: 8,
    borderRadius: 20,
  },
  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  orderImage: {
    width: 64,
    height: 64,
    borderRadius: 8,
    marginRight: 16,
    elevation: 3,
  },
  orderDetails: {
    flex: 1,
  },
  orderHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  orderTitle: {
    fontSize: 16,
    color: '#000',
    top: 1,
    right: 1,
    fontFamily: 'SofiaProBold',
  },
  orderTitle1: {
    fontSize: 16,
    color: '#000',
    top: 16,
    right: 141,
    fontFamily: 'SofiaProBold',
    marginBottom: 10,
    marginTop: 13,
  },
  orderTitle2: {
    fontSize: 16,
    color: '#000',
    top: 16,
    right: 135,
    fontFamily: 'SofiaProBold',
  },
  orderNumber: {
       fontSize: 14,
    color: '#FF6C4F',
    fontFamily: 'SofiaProMedium',
  },
  orderItems: {
    fontSize: 14,
    color: 'gray',
    fontFamily: 'SofiaProMedium',
  },
  estimatedTimeContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  estimatedTimeText: {
    fontSize: 16,
    color: 'gray',
    top: 16,
    left: -80,
    fontFamily: 'SofiaProMedium',
    marginBottom: 15,
  },
  estimatedTime: {
    fontSize: 26,
    color: '#000',
    top: 45,
    left: -200,
    fontFamily: 'SofiaProBold',
    marginLeft: 8,
    marginTop:  10,
    
  },
  estimatedTimeSmall: {
    fontSize: 14,
    color: '#777',
    fontFamily: 'SofiaProMedium',
    marginTop: 20,
  },
  foodStatus1: {
    fontSize: 16,
    color: 'gray',
    fontFamily: 'SofiaProMedium',
    marginRight: -16,
    left: 205,
    marginTop: -20,

  },
  foodStatus: {
    color: '#000',
    fontFamily: 'SofiaProMedium',
    left: 136,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    marginHorizontal: 4,

  },
  activeButton: {
    backgroundColor: '#FF6C4F',
  },
  buttonText: {
    fontSize: 15,
    color: '#000',
    fontFamily: 'SofiaProMedium',
  },
  activeButtonText: {
    color: '#fff',
  },
  lastedOrdersText: {
    fontSize: 16,
    color: '#000',
    fontFamily: 'SofiaProBold',
    marginLeft: 24,
    marginVertical: 16,
  },
  orderPrice: {
    fontSize: 16,
    color: '#000',
    right: 49,
    fontFamily: 'SofiaProBold',
  },
  orderPrice1: {
    fontSize: 16,
    color: '#000',
    right: 20,
    fontFamily: 'SofiaProBold',
  },
  orderInfo: {
    fontSize: 14,
    color: '#777',
    fontFamily: 'SofiaProMedium',
    marginVertical: 4,
    marginBottom: 20,
  },
  orderDelivered: {
    fontSize: 14,
    color: '#00C853',
    fontFamily: 'SofiaProMedium',
    marginTop: 5,
  },
  dot: {
    color: '#00C853',
    fontSize: 20,
  },
  nameIcon: {
    width: 16,
    height: 16,
    marginLeft: 8,
    top: 18,
    right: 144,
  },
  nameIcon1: {
    width: 16,
    height: 16,
    marginLeft: -101,
    marginTop: 3,
  },
  nameIcon2: {
    width: 16,
    height: 16,
    top: 18,
    marginLeft: 8,
    right: 140,
  },
});
 
export default OrdersScreen;