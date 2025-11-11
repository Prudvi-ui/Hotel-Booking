import React, { useState ,useContext} from 'react';
import {
    View,
    Text,
    TextInput,
    FlatList,
    TouchableOpacity,
    Modal,
    ScrollView,
    Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Slider from '@react-native-community/slider';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'

export default function Search({ navigation }) {
    const [recentHotels, setRecentHotels] = useState([
        { id: '1', name: 'The Grand Hyatt' },
        { id: '2', name: 'Radisson Blu' },
        { id: '3', name: 'Marriott Hotel' },
        { id: '4', name: 'The Leela Palace' },
        { id: '5', name: 'Taj Mahal Hotel' },
    ]);

    const [filterModalVisible, setFilterModalVisible] = useState(false);
    const [priceRange, setPriceRange] = useState([100, 10000]);
    const [selectedTime, setSelectedTime] = useState(null);
    const [selectedStars, setSelectedStars] = useState(null);
    const [selectedState, setSelectedState] = useState(null);
    const [selectedSort, setSelectedSort] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const { theme, toggleTheme } = useContext(ThemeContext);
    const isDarkTheme = theme === 'dark';
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const [hotels, setHotels] = useState([
        {
            id: '1',
            name: 'Royale President',
            location: 'Paris, France',
            price: 29,
            rating: 4.8,
            reviews: 1988,
            image: require('../Images/h1.jpg'),
            bookmarked: false,
        },
        {
            id: '2',
            name: 'Laluna De Hotel',
            location: 'Istanbul, Turkey',
            price: 33,
            rating: 4.8,
            reviews: 4378,
            image: require('../Images/h2.jpg'),
            bookmarked: false,
        },
        {
            id: '3',
            name: 'Le De Merische',
            location: 'London, United Kingdom',
            price: 31,
            rating: 4.6,
            reviews: 3672,
            image: require('../Images/h3.jpg'),
            bookmarked: false,
        },
    ]);

    const handleRemoveHotel = (id) => {
        setRecentHotels((prevHotels) => prevHotels.filter((hotel) => hotel.id !== id));
    };

    const handleToggleBookmark = (id) => {
        setHotels((prevHotels) =>
            prevHotels.map((hotel) =>
                hotel.id === id
                    ? { ...hotel, bookmarked: !hotel.bookmarked }
                    : hotel
            )
        );
    };

    const filteredHotels = hotels.filter((hotel) =>
        hotel.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <View style={{ flex: 1, backgroundColor: 'white', paddingHorizontal: 20 }}>
            {/* Search Bar */}
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginHorizontal: 10,
                    gap: 5,
                    alignSelf: 'center',
                }}>
                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        backgroundColor: '#f0f0f0',
                        borderRadius: 10,
                        paddingHorizontal: 10,
                        marginVertical: 20,
                        borderWidth: 1,
                        flex: 1,
                    }}>
                    <Icon name="magnify" size={20} color="black" />
                    <TextInput
                        placeholder="Search"
                        style={{ flex: 1, paddingVertical: 8, paddingLeft: 10, fontSize: 16 }}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    <Icon
                        name="filter-variant"
                        size={20}
                        color="black"
                        onPress={() => setFilterModalVisible(true)}
                    />
                </View>
                <Icon
                    name="close"
                    size={30}
                    color="black"
                    onPress={() => navigation.goBack()}
                />
            </View>

            {searchQuery.trim() ? (
                <>
                    {/* Search Results */}
                    <FlatList
                        data={filteredHotels}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <View
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    backgroundColor: '#fff',
                                    padding: 15,
                                    borderRadius: 10,
                                    marginBottom: 10,
                                    borderWidth: 1,
                                    borderColor: '#ddd',
                                }}>
                                <Image
                                    source={item.image}
                                    style={{
                                        width: 80,
                                        height: 80,
                                        borderRadius: 10,
                                        marginRight: 10,
                                    }}
                                />
                                <View style={{ flex: 1 }}>
                                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'black' }}>
                                        {item.name}
                                    </Text>
                                    <Text style={{ fontSize: 14, color: 'gray' }}>{item.location}</Text>
                                    <Text style={{ fontSize: 14, color: 'black' }}>
                                        ${item.price} / night
                                    </Text>
                                    <Text style={{ fontSize: 14, color: 'gray' }}>
                                        {item.rating} ⭐ ({item.reviews} reviews)
                                    </Text>
                                </View>
                                <TouchableOpacity onPress={() => handleToggleBookmark(item.id)}>
                                    <Icon
                                        name={item.bookmarked ? 'bookmark' : 'bookmark-outline'}
                                        size={24}
                                        color={item.bookmarked ? 'green' : 'black'}
                                    />
                                </TouchableOpacity>
                            </View>
                        )}
                    />
                </>
            ) : (
                <>
                    {/* Recent Section */}
                    <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 20, marginBottom: 10 }}>
                        Recent
                    </Text>
                    <FlatList
                        data={recentHotels}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={{
                                    flexDirection: 'row',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    backgroundColor: '#fff',
                                    padding: 15,
                                    borderRadius: 10,
                                    marginBottom: 10,
                                    borderWidth: 1,
                                    borderColor: '#ddd',
                                }}>
                                <Text style={{ fontSize: 16, color: 'black' }}>{item.name}</Text>
                                <TouchableOpacity onPress={() => handleRemoveHotel(item.id)}>
                                    <Icon name="close-circle-outline" size={24} color="black" />
                                </TouchableOpacity>
                            </TouchableOpacity>
                        )}
                        ListEmptyComponent={
                            <Text style={{ color: 'gray', fontSize: 16, textAlign: 'center', marginTop: 20 }}>
                                No recent searches
                            </Text>
                        }
                    />
                </>
            )}

            {/* Filter Modal */}
            <Modal visible={filterModalVisible} animationType="slide" transparent={true}>
                <View
                    style={{
                        flex: 1,
                        backgroundColor: '#fff',
                        margin: 20,
                        borderRadius: 10,
                        padding: 20,
                    }}>

                    <Text
                        style={{
                            fontSize: 20,
                            fontWeight: 'bold',
                            color: 'black',
                            marginBottom: 10,
                        }}>
                        Filter Hotel
                    </Text>

                    {/* State Section */}
                    <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 5 }}>
                        State
                    </Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 15 }}>
                        {['Vishakapatnam', 'Srikakulam', 'Vijayanagaram', 'Vijayawada'].map((country) => (
                            <TouchableOpacity
                                key={country}
                                onPress={() => setSelectedState(country)}
                                style={{
                                    paddingVertical: 10,
                                    paddingHorizontal: 15,
                                    borderWidth: 1,
                                    borderColor: '#ccc',
                                    borderRadius: 20,
                                    marginRight: 10,
                                    marginBottom: 10,
                                    backgroundColor: selectedState === country ? 'green' : '#f0f0f0',
                                }}>
                                <Text style={{ color: selectedState === country ? 'white' : 'black' }}>{country}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Sort Results */}
                    <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 5 }}>
                        Sort Results
                    </Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 15 }}>
                        {['Highest Popularity', 'Highest Price', 'Lowest Price'].map((option) => (
                            <TouchableOpacity
                                key={option}
                                onPress={() => setSelectedSort(option)}
                                style={{
                                    paddingVertical: 10,
                                    paddingHorizontal: 15,
                                    borderWidth: 1,
                                    borderColor: '#ccc',
                                    borderRadius: 20,
                                    marginRight: 10,
                                    marginBottom: 10,
                                    backgroundColor: selectedSort === option ? 'green' : '#f0f0f0',
                                }}>
                                <Text style={{ color: selectedSort === option ? 'white' : 'black' }}>
                                    {option}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Price Range */}
                    <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 5 }}>
                        Price Range Per Night
                    </Text>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text>₹{priceRange[0]}</Text>
                        <Text>₹{priceRange[1]}</Text>
                    </View>
                    <Slider
                        style={{ width: '100%', height: 40 }}
                        minimumValue={100}
                        maximumValue={10000}
                        step={1}
                        value={priceRange[0]}
                        onValueChange={(value) =>
                            setPriceRange([value, priceRange[1]])
                        }
                    />

                    {/* Availability According to Time */}
                    <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 5 }}>
                        Availability According to Time
                    </Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 15 }}>
                        {['Morning', 'Afternoon', 'Evening'].map((time) => (
                            <TouchableOpacity
                                key={time}
                                onPress={() => setSelectedTime(time)}
                                style={{
                                    flex: 1,
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    paddingVertical: 10,
                                    margin: 5,
                                    backgroundColor: selectedTime === time ? 'green' : '#f0f0f0',
                                    borderRadius: 10,
                                }}>
                                <Text style={{ color: selectedTime === time ? 'white' : 'black' }}>
                                    {time}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Star Rating */}
                    <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 5 }}>
                        Star Rating
                    </Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 15 }}>
                        {[5, 4, 3, 2, 1].map((star) => (
                            <TouchableOpacity
                                key={star}
                                onPress={() => setSelectedStars(star)}
                                style={{
                                    paddingVertical: 10,
                                    paddingHorizontal: 15,
                                    margin: 5,
                                    backgroundColor: selectedStars === star ? 'green' : '#f0f0f0',
                                    borderRadius: 20,
                                }}>
                                <Text style={{ color: selectedStars === star ? 'white' : 'black' }}>
                                    {star} Star
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Buttons */}
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 }}>
                        <TouchableOpacity style={{ padding: 15, borderRadius: 10, backgroundColor: '#ccc', flex: 1, marginRight: 10 }} onPress={() => setFilterModalVisible(false)}>
                            <Text style={{ textAlign: 'center', color: 'black' }}>Reset</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={{ padding: 15, borderRadius: 10, backgroundColor: 'green', flex: 1 }} onPress={() => setFilterModalVisible(false)}>
                            <Text style={{ textAlign: 'center', color: 'white' }}>Apply Filter</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}
