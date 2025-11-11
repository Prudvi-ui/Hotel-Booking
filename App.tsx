import React, { useState, useEffect,useContext  } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider } from 'react-native-paper';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Splash from './Asserts/Screens/Splash';
import Login1 from './Asserts/Screens/Login1';
import Login2 from './Asserts/Screens/Login2';
import Otp from './Asserts/Screens/Otp';
import Signup from './Asserts/Screens/Signup';
import Home from './Asserts/Screens/Home';
import Forgotpsw from './Asserts/Screens/Forgotpsw';
import Creatpsw from './Asserts/Screens/Creatpsw';
import Search from './Asserts/Screens/Search';
import Notifications from './Asserts/Screens/Notifications';
import Bookmark from './Asserts/Screens/Bookmark';
import Profile from './Asserts/Screens/Profile';
import Editprofile from './Asserts/Screens/Editprofile';
import Recentlybooked from './Asserts/Screens/Recentlybooked';
import Notificationsettings from './Asserts/Screens/Notificationsettings';
import Security from './Asserts/Screens/Security';
import Hoteldetails from './Asserts/Screens/Hoteldetails';
import Gallery from './Asserts/Screens/Gallery';
import Reviews from './Asserts/Screens/Reviews';
import BookingScreen from './Asserts/Screens/Bookinghistory';
import { ThemeProvider, ThemeContext } from './Asserts/ThemeContext';
import { lightTheme, darkTheme } from './Asserts/thems';
import TicketScreen from './Asserts/Screens/Ticket';
import Payment from './Asserts/Screens/Payment'

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();


const AppContent = () => {
  const { theme } = useContext(ThemeContext); 
const selectedTheme = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <NavigationContainer theme={{ colors: selectedTheme }}>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" component={Splash} options={{ headerShown: false }} />
        <Stack.Screen name="Main" component={TabStackNav} options={{ headerShown: false }} />
        <Stack.Screen name="Login1" component={Login1} options={{ headerShown: false }} />
        <Stack.Screen name="Login2" component={Login2} options={{ headerShown: false }} />
        <Stack.Screen name="Forgotpsw" component={Forgotpsw} options={{ headerShown: false }} />
        <Stack.Screen name="Otp" component={Otp} options={{ headerShown: false }} />
        <Stack.Screen name="Signup" component={Signup} options={{ headerShown: false }} />
        <Stack.Screen name="Creatpsw" component={Creatpsw} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        <Stack.Screen name="Search" component={Search} options={{ headerShown: false }} />
        <Stack.Screen name="Notifications" component={Notifications} options={{ headerShown: false }} />
        <Stack.Screen name="Bookmark" component={Bookmark} options={{ headerShown: false }} />
        <Stack.Screen name="Profile" component={Profile} options={{ headerShown: false }} />
        <Stack.Screen name="Editprofile" component={Editprofile} options={{ headerShown: false }} />
        <Stack.Screen name="Recentlybooked" component={Recentlybooked} options={{ headerShown: false }} />
        <Stack.Screen name="Notificationsettings" component={Notificationsettings} options={{ headerShown: false }} />
        <Stack.Screen name="Security" component={Security} options={{ headerShown: false }} />
        <Stack.Screen name="Hoteldetails" component={Hoteldetails} options={{ headerShown: false }} />
        <Stack.Screen name="Gallery" component={Gallery} options={{ headerShown: false }} />
        <Stack.Screen name="Reviews" component={Reviews} options={{ headerShown: false }} />
        <Stack.Screen name="BookingScreen" component={BookingScreen} options={{ headerShown: false }} />
        <Stack.Screen name="TicketScreen" component={TicketScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Payment" component={Payment} options={{ headerShown: false }} />

      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default function App() {
  return (
   <ThemeProvider>
  <Provider>
    <AppContent />
  </Provider>
</ThemeProvider>
  );
}

const TabStackNav = () => {
  return (
    <Tab.Navigator
      initialRouteName="Splash"
      screenOptions={{
        tabBarShowLabel: false,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: 'bold',
        
        },
        tabBarActiveTintColor: 'green',
        tabBarInactiveTintColor: 'black',
        tabBarStyle: {
          position: 'absolute',
          height: 60,
          paddingTop: 5,
          backgroundColor: 'black',
          // borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOpacity: 0.1,
          shadowRadius: 10,
          borderRadius: 30,
          marginBottom: 10,
          borderWidth:1,
          borderColor:'lightgray',
          margin:10
      
          
        },
        tabBarIconStyle: {
          marginTop: 0,
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: 'bold',
          textAlign: 'center',
         
        },
        tabBarItemStyle: {
          borderRadius: 10,
          
          
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="home-outline" size={36} color={focused ? "green" : "white"} />
          ),
        }}
      />
      <Tab.Screen
        name="Search"
        component={Search}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="magnify" size={36} color={focused ? "green" : "white"} />
          ),
          tabBarLabel: 'Search location',
        }}
      />
      <Tab.Screen
        name="Booking"
        component={BookingScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="note-text" size={36} color={focused ? "green" : "white"} />
          ),
          tabBarLabel: 'Bookmark',
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <Icon name="account-circle-outline" size={34} color={focused ? "green" : "white"} />
          ),
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};


