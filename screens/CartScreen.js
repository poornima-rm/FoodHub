import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, FlatList, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
 
const CartScreen = () => {
  const navigation = useNavigation();
  
  const cartItems = [
    {
      id: '1',
      name: 'Red n hot pizza',
      description: 'Spicy chicken, beef',
      price: 15.30,
      quantity: 2,
      image: require('../images/pizza1.jpg'),
    },
    {
      id: '2',
      name: 'Greek salad',
      description: 'with baked salmon',
      price: 12.00,
      quantity: 2,
      image: require('../images/salad.jpg'),
    },
  ];
 
  const [quantities, setQuantities] = useState(cartItems.map(item => item.quantity));
  const [pressedButton, setPressedButton] = useState(Array(cartItems.length).fill(null));
  const formatCount = (quantities) => (quantities < 10 ? `0${quantities}` : '${quantities}');
 
  const handleIncrement = (index) => {
    const newQuantities = [...quantities];
    newQuantities[index] += 1;
    setQuantities(newQuantities);
 
    const newPressedButton = Array(cartItems.length).fill(null);
    newPressedButton[index] = 'increment';
    setPressedButton(newPressedButton);
  };
 
  const handleDecrement = (index) => {
    if (quantities[index] > 1) {
      const newQuantities = [...quantities];
      newQuantities[index] -= 1;
      setQuantities(newQuantities);
 
      const newPressedButton = Array(cartItems.length).fill(null);
      newPressedButton[index] = 'decrement';
      setPressedButton(newPressedButton);
    }
  };
 
  const renderItem = ({ item, index }) => (
    <View style={styles.itemContainer}>
      <Image source={item.image} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemName}>{item.name}</Text>
          <TouchableOpacity>
            <Text style={styles.removeButton}>×</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.itemDescription}>{item.description}</Text>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.quantityContainer}>
        <TouchableOpacity
          onPress={() => handleDecrement(index)}
          style={[
            styles.quantityButton,
            pressedButton[index] === 'decrement' && styles.pressedButton
          ]}
        >
          <Text style={styles.quantityButtonText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{formatCount(quantities[index])}</Text>
        <TouchableOpacity
          onPress={() => handleIncrement(index)}
          style={[
            styles.quantityButton,
            pressedButton[index] === 'increment' && styles.pressedButton
          ]}
        >
          <Text style={styles.quantityButtonText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
 
  const subtotal = cartItems.reduce((sum, item, index) => sum + item.price * quantities[index], 0);
  const taxAndFees = 5.30;
  const delivery = 1.00;
  const total = subtotal + taxAndFees + delivery;
 
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>{'<'}</Text>
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Cart</Text>
      </View>
      <FlatList
        data={cartItems}
        renderItem={renderItem}
keyExtractor={item => item.id}
        ListFooterComponent={
          <View style={styles.footer}>
            <View style={styles.promoContainer}>
              <TextInput placeholder="Promo Code" style={styles.promoInput} />
              <TouchableOpacity style={styles.promoButton}>
                <Text style={styles.promoButtonText}>Apply</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.summaryContainer}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Subtotal:</Text>
                <Text style={styles.summaryValue}>${subtotal.toFixed(2)}<Text style={styles.currency}> USD</Text></Text>
              </View>
              <View style={styles.separator} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Tax and Fees:</Text>
                <Text style={styles.summaryValue}>${taxAndFees.toFixed(2)}<Text style={styles.currency}> USD</Text></Text>
              </View>
              <View style={styles.separator} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Delivery:</Text>
                <Text style={styles.summaryValue}>${delivery.toFixed(2)}<Text style={styles.currency}> USD</Text></Text>
              </View>
              <View style={styles.separator} />
              <View style={styles.summaryRow}>
                <Text style={styles.totalLabel}>Total:</Text>
                <Text style={styles.totalValue}>${total.toFixed(2)}<Text style={styles.currency}> USD</Text></Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Rating')} style={styles.checkoutButton}>
              <Text style={styles.checkoutButtonText}>CHECKOUT</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
};
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 70,
    left: 160,
    top: 28,
  },
  backButton: {
    position: 'absolute',
    top: 30,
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
  headerTitle: {
    fontSize: 20,
    fontFamily: 'SofiaProBold',
    color: '#000',
  },
  itemContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#fff',
    paddingBottom: 8,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 16,
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemName: {
    fontSize: 18,
    fontFamily: 'SofiaProBold',
    color: '#000',
  },
  removeButton: {
    top: -10,
    fontSize: 24,
    left: 105,
    color: '#FF6C4F',
  },
  itemDescription: {
    color: 'grey',
    fontFamily: 'SofiaProLight',
  },
  itemPrice: {
    marginTop: 4,
    color: '#FF6C4F',
    fontFamily: 'SofiaProBold',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  quantityButton: {
    borderWidth: 1,
    borderColor: '#FF6C4F',
    padding: 8,
    borderRadius: 50,
    backgroundColor: '#fff',
    width: 35,
    height: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5,
  },
  pressedButton: {
    backgroundColor: '#FF6C4F',
  },
  quantityButtonText: {
    fontSize: 18,
    marginTop: -5,
    alignItems: 'center',
    justifyContent: 'center',
    color: 'gray',
  },
  quantity: {
    fontSize: 16,
    marginHorizontal: 8,
    color: '#000',
  },
  footer: {
    marginTop: 16,
  },
  promoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 36,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    borderRadius: 28,
    padding: 6,
  },
  promoInput: {
    flex: 1,
    paddingHorizontal: 8,
    fontFamily: 'SofiaProLight',
  },
  promoButton: {
    backgroundColor: '#FF6C4F',
    paddingVertical: 12,
    paddingHorizontal: 23,
    borderRadius: 27,
  },
  promoButtonText: {
    color: '#fff',
    fontFamily: 'SofiaProBold',
  },
  summaryContainer: {
    marginBottom: 36,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    marginVertical: 8,
  },
  summaryLabel: {
    fontSize: 17,
    fontFamily: 'SofiaProBold',
    color: '#000',
  },
  summaryValue: {
    fontSize: 16,
    fontFamily: 'SofiaProBold',
    color: '#000',
  },
  currency: {
    fontSize: 12,
    color: '#999',
  },
  totalLabel: {
    fontSize: 18,
    fontFamily: 'SofiaProBold',
    color: '#000',
  },
  totalValue: {
    fontSize: 18,
    fontFamily: 'SofiaProBold',
    color: '#000',
  },
  checkoutButton: {
    backgroundColor: '#FF6C4F',
    paddingVertical: 12,
    borderRadius: 28,
    alignItems: 'center',
    width: '65%',
    left: 69,
    marginTop: 120,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'SofiaProMedium',
  },
});
 
export default CartScreen;