import React, { useState,useContext} from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, FlatList, Image, ScrollView, } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'

export default function Recentlybooked({ navigation }) {
const { theme, toggleTheme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    const toggleBookmark = (id, type) => {
        if (type === 'hotel') {
          setHotels((prevHotels) =>
            prevHotels.map((hotel) =>
              hotel.id === id ? { ...hotel, bookmarked: !hotel.bookmarked } : hotel
            )
          );
        } else if (type === 'recent') {
          setRecentlyBooked((prevBookings) =>
            prevBookings.map((booking) =>
              booking.id === id ? { ...booking, bookmarked: !booking.bookmarked } : booking
            )
          );
        }
      };
    const [recentlyBooked, setRecentlyBooked] = useState([
        { id: '6', name: 'Royal Stay', location: 'Hyderabad, Telangana', price: '₹3500 / per night', rating: 4.3, image: require('../Images/h2.jpg'), bookmarked: false, reviews: '200' },
        { id: '7', name: 'Sea Side Resort', location: 'Goa', price: '₹4500 / per night', rating: 4.6, image: require('../Images/h1.jpg'), bookmarked: false, reviews: '200' },
        { id: '8', name: 'Hilltop Villa', location: 'Ooty, Tamil Nadu', price: '₹2000 / per night', rating: 4.7, image: require('../Images/h4.jpg'), bookmarked: false, reviews: '200' },
    ]);

    const renderRecentlyBookedCard = ({ item }) => (
        // <View style={{ marginBottom: 20, marginRight: 20 }}>
        //   <TouchableOpacity>
        //     <Image source={item.image} style={{ width: 150, height: 150, borderRadius: 15 }} />
        //     <View style={{ position: 'absolute', top: 10, left: 10, backgroundColor: 'white', borderRadius: 10, padding: 2 }}>
        //       <TouchableOpacity onPress={() => toggleBookmark(item.id, 'recent')}>
        //         <Icon
        //           name={item.bookmarked ? 'bookmark' : 'bookmark-outline'}
        //           size={29}
        //           color={item.bookmarked ? 'green' : 'black'}
        //         />
        //       </TouchableOpacity>
        //     </View>
        //     <View style={{ position: 'absolute', top: 10, right: 10, backgroundColor: 'black', borderRadius: 10, padding: 5 }}>
        //       <Text style={{ color: 'white', fontSize: 12 }}>⭐ {item.rating}</Text>
        //     </View>
        //   </TouchableOpacity>
        //   <Text style={{ fontWeight: 'bold', marginTop: 10 }}>{item.name}</Text>
        //   <Text style={{ color: '#888' }}>{item.location}</Text>
        //   <Text style={{ fontWeight: 'bold' }}>{item.price}</Text>
        // </View>
        <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#ddd', }}>
            <Image source={item.image} style={{ width: 80, height: 80, borderRadius: 10, marginRight: 10, }} />
            <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'black' }}>
                    {item.name}
                </Text>
                <Text style={{ fontSize: 14, color: 'gray' }}>{item.location}</Text>
                <Text style={{ fontSize: 14, color: 'black' }}>₹{item.price} / 1 night</Text>
                <Text style={{ fontSize: 14, color: 'gray' }}>
                    {item.rating} ⭐ ({item.reviews} reviews)
                </Text>
            </View>
            <TouchableOpacity onPress={() => toggleBookmark(item.id, 'recent')}>
                <Icon
                    name={item.bookmarked ? 'bookmark' : 'bookmark-outline'}
                    size={24}
                    color={item.bookmarked ? 'green' : 'black'}
                />
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        <View style={{ flex: 1, backgroundColor: 'white', padding: 16 }}>
            {/* Header */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                <Icon name="chevron-left" size={35} color="black" onPress={() => navigation.goBack()} />
                <Text style={{ fontSize: 19, fontWeight: 'bold', flex: 1, color: 'black' }}>Recently Booked</Text>
            </View>
            <ScrollView>
               <View>
               <FlatList
                    data={recentlyBooked}
                    keyExtractor={(item) => item.id}
                    renderItem={renderRecentlyBookedCard}
                    vertical={true}
                    // showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingVertical: 10 }}
                />
               </View>
            </ScrollView>
        </View>
    )
}