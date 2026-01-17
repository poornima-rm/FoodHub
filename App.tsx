import 'react-native-gesture-handler';
import * as Animated from 'react-native-reanimated';
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import WelcomeScreen from './screens/welcomescreen';
import LoginScreen from './screens/LoginScreen';
import SplashScreen from './screens/splashscreen';
import SignUpScreen from './screens/SignupScreen';
import VerificationScreen from './screens/VerificationScreen';
import ResetPasswordScreen from './screens/ResetPassword';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import OrdersScreen from './screens/OrdersScreen';
import CustomDrawerContent from './screens/CustomDrawerContent';
import RestaurantDetailScreen from './screens/RestaurantDetailsScreen';
import CartScreen from './screens/CartScreen';
import FavouritesScreen from './screens/FavouritesScreen';
import DeliveryScreen from './screens/DeliveryScreen';
import PizzaScreen from './screens/PizzaScreen';
import ReviewRestaurantScreen from './screens/ReviewRestaurant';
import ReviewScreen from './screens/ReviewScreen';
import RatingScreen from './screens/RatingScreen';
 
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
 
const DrawerNavigator = () => {
  return (
    <Drawer.Navigator drawerContent={(props) => <CustomDrawerContent {...props} />}>
      <Drawer.Screen name="Home" component={HomeScreen} />
      <Drawer.Screen name="Profile" component={ProfileScreen} />
      <Drawer.Screen name="Orders" component={OrdersScreen} />
      <Drawer.Screen name="Delivery" component={DeliveryScreen} />
    </Drawer.Navigator>
  );
};
 
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Signup" component={SignUpScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Verification" component={VerificationScreen} options={{ headerShown: false }} />
        <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Drawer" component={DrawerNavigator} options={{ headerShown: false }} />
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: false }} />
        <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Cart" component={CartScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Favourites" component={FavouritesScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Pizza" component={PizzaScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Revrest" component={ReviewRestaurantScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Review" component={ReviewScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Rating" component={RatingScreen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}