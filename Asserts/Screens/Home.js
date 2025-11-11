import React, { useState, useContext } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'

export default function Home({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('Recommended');
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const [hotels, setHotels] = useState([
    { id: '1', name: 'Novatel Hotel', location: 'Vizag, Andhra Pradesh', price: '₹2999 / per night', rating: 4.8, image: require('../Images/h1.jpg'), category: 'Recommended', bookmarked: false },
    { id: '2', name: 'Apsara Hotel', location: 'Vizag, Andhra Pradesh', price: '₹320 / per night', rating: 4.5, image: require('../Images/h2.jpg'), category: 'Popular', bookmarked: false },
    { id: '3', name: 'Grand Plaza', location: 'Vizag, Andhra Pradesh', price: '₹400 / per night', rating: 4.9, image: require('../Images/h3.jpg'), category: 'Trending', bookmarked: false },
    { id: '4', name: 'Ocean Breeze', location: 'Vizag, Andhra Pradesh', price: '₹500 / per night', rating: 4.7, image: require('../Images/h4.jpg'), category: 'Recommended', bookmarked: false },
    { id: '5', name: 'City Lights', location: 'Vizag, Andhra Pradesh', price: '₹600 / per night', rating: 4.6, image: require('../Images/h5.jpg'), category: 'Popular', bookmarked: false },
  ]);

  const [recentlyBooked, setRecentlyBooked] = useState([
    { id: '6', name: 'Royal Stay', location: 'Hyderabad, Telangana', price: '₹3500 / per night', rating: 4.3, image: require('../Images/h2.jpg'), bookmarked: false, reviews: '200' },
    { id: '7', name: 'Sea Side Resort', location: 'Goa', price: '₹4500 / per night', rating: 4.6, image: require('../Images/h1.jpg'), bookmarked: false, reviews: '200' },
    { id: '8', name: 'Hilltop Villa', location: 'Ooty, Tamil Nadu', price: '₹2000 / per night', rating: 4.7, image: require('../Images/h4.jpg'), bookmarked: false, reviews: '200' },
  ]);

  const filteredHotels = hotels.filter((hotel) => hotel.category === selectedCategory);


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

  const renderHotelCard = ({ item }) => {
    return (
      <View style={{ marginBottom: 20, marginRight: 20 }}>
        <TouchableOpacity onPress={() => navigation.navigate('Hoteldetails')}>
          <Image source={item.image} style={{ width: 200, height: 250, borderRadius: 15 }} />
          <View style={{ position: 'absolute', top: 10, left: 10, backgroundColor: currentTheme.background, borderRadius: 10, padding: 2 }}>
            <TouchableOpacity onPress={() => toggleBookmark(item.id, 'hotel')}>
              <Icon
                name={item.bookmarked ? 'bookmark' : 'bookmark-outline'}
                size={29}
                color={item.bookmarked ? 'green' : currentTheme.text}
              />
            </TouchableOpacity>
          </View>
          <View style={{ position: 'absolute', top: 10, right: 10, backgroundColor: currentTheme.background, borderRadius: 10, padding: 5 }}>
            <Text style={{ color: currentTheme.text, fontSize: 12 }}>⭐ {item.rating}</Text>
          </View>
        </TouchableOpacity>
        <Text style={{ fontWeight: 'bold', marginTop: 10, color: currentTheme.text }}>{item.name}</Text>
        <Text style={{ color: currentTheme.text }}>{item.location}</Text>
        <Text style={{ fontWeight: 'bold', color: currentTheme.text }}>{item.price}</Text>
      </View>
    )
  }

  const renderRecentlyBookedCard = ({ item }) => (
    <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: currentTheme.background, padding: 15, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#ddd', }} onPress={() => navigation.navigate('Hoteldetails')}>
      <Image source={item.image} style={{ width: 80, height: 80, borderRadius: 10, marginRight: 10, }} />
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold', color: currentTheme.text }}>
          {item.name}
        </Text>
        <Text style={{ fontSize: 14, color: currentTheme.text }}>{item.location}</Text>
        <Text style={{ fontSize: 14, color: currentTheme.text }}>₹{item.price} / 1 night</Text>
        <Text style={{ fontSize: 14, color: currentTheme.text }}>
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
    <ScrollView style={{ flex: 1, backgroundColor: currentTheme.background, padding: 20 }} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Image source={require('../Images/logo.png')} resizeMode="cover" style={{ width: 40, height: 40 }} />
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginLeft: 10 }}>Maberu Hotel</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Icon name="bell-ring-outline" size={28} style={{ marginHorizontal: 10 }} onPress={() => navigation.navigate('Notifications')} />
          <Icon name="bookmark-outline" size={28} onPress={() => navigation.navigate('Bookmark')} />
        </View>
      </View>

      {/* Welcome Text */}
      <Text style={{ color: currentTheme.text, fontWeight: 'bold', fontSize: 22, marginVertical: 20 }}>Hello, abc 👋</Text>

      {/* Search Bar */}
      <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#f0f0f0', borderRadius: 10, paddingHorizontal: 10 }} onPress={() => navigation.navigate('Search')}>
        <Icon name="magnify" size={20} color={currentTheme.text} />
        <TextInput placeholder="Search" placeholderTextColor={currentTheme.text} editable={false} style={{ flex: 1, paddingVertical: 8, marginLeft: 10, fontSize: 16 }} />
        <Icon name="filter-variant" size={20} color={currentTheme.text} />
      </TouchableOpacity>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 10 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginVertical: 20, gap: 10 }}>
          {['Recommended', 'Popular', 'Trending', 'Nearby'].map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => setSelectedCategory(category)}
              style={{
                backgroundColor: selectedCategory === category ? '#000' : '#fff',
                borderRadius: 20,
                paddingVertical: 8,
                paddingHorizontal: 20,
                borderWidth: 1,
                borderColor: selectedCategory === category ? '#000' : '#ccc',
              }}
            >
              <Text style={{ color: selectedCategory === category ? '#fff' : '#333', fontWeight: 'bold' }}>{category}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {filteredHotels.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 20, fontSize: 16, color: currentTheme.text }}>No hotels available in this category</Text>
      ) : (
        <View>
          <FlatList
            data={filteredHotels}
            keyExtractor={(item) => item.id}
            renderItem={renderHotelCard}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingVertical: 10 }}
          />
        </View>
      )}



      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 20, backgroundColor: 'black', padding: 10, borderRadius: 10 }}>
        <Text style={{ fontWeight: 'bold', fontSize: 18, color: "white" }}>Recently Booked</Text>
        <TouchableOpacity style={{}} onPress={() => navigation.navigate('Recentlybooked')}>
          <Text style={{ fontWeight: 'bold', fontSize: 18, color: "white", }}>See all</Text>
        </TouchableOpacity>
      </View>

      <View>
        <FlatList
          data={recentlyBooked.slice(0, 4)}
          keyExtractor={(item) => item.id}
          renderItem={renderRecentlyBookedCard}
          vertical={true}
          // showsHorizontalScrollIndicator={false}

          contentContainerStyle={{ paddingVertical: 10 }}
        />
      </View>
    </ScrollView>
  );
}
