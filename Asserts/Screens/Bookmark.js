import React, { useState ,useContext} from 'react';
import {View,Text,TouchableOpacity,ScrollView,FlatList,Image, Modal,} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'

export default function Bookmark({ navigation }) {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const [hotels, setHotels] = useState([
        {
            id: '1',name: 'Royale President', location: 'Srikakulam, Ap',  price: 2900,rating: 4.8,reviews: 1988,image: require('../Images/h1.jpg'), bookmarked: true, },   
        {
            id: '2',
            name: 'Laluna De Hotel',
            location: 'Vizag, Ap',
            price: 337,
            rating: 4.8,
            reviews: 4378,
            image: require('../Images/h2.jpg'),
            bookmarked: true,
        },
        {
            id: '3',
            name: 'Le De Merische',
            location: 'palasa, Ap ',
            price: 316,
            rating: 4.6,
            reviews: 3672,
            image: require('../Images/h3.jpg'),
            bookmarked: true,
        },
    ]);

    const [selectedHotel, setSelectedHotel] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);

    const handleBookmarkPress = (hotel) => {
        setSelectedHotel(hotel);
        setModalVisible(true);
    };

    const handleRemoveBookmark = () => {
        if (selectedHotel) {
            setHotels((prevHotels) =>
                prevHotels.map((hotel) =>
                    hotel.id === selectedHotel.id ? { ...hotel, bookmarked: false } : hotel
                )
            );
        }
        setModalVisible(false);
        setSelectedHotel(null);
    };

    const renderHotel = ({ item }) => {
        return (
            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: currentTheme.background, padding: 15,borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#ddd',}} onPress={()=>navigation.navigate("Hoteldetails")}>
                <Image source={item.image}style={{width: 80, height: 80, borderRadius: 10, marginRight: 10, }} />
                <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', color: currentTheme.text}}>
                        {item.name}
                    </Text>
                    <Text style={{ fontSize: 14, color: currentTheme.text }}>{item.location}</Text>
                    <Text style={{ fontSize: 14, color: currentTheme.text }}>₹{item.price} / 1 night</Text>
                    <Text style={{ fontSize: 14, color: currentTheme.text }}>
                        {item.rating} ⭐ ({item.reviews} reviews)
                    </Text>
                </View>
                <TouchableOpacity onPress={() => handleBookmarkPress(item)}>
                    <Icon
                        name={item.bookmarked ? 'bookmark' : 'bookmark-outline'}
                        size={24}
                        color={item.bookmarked ? 'green' : 'black'}
                    />
                </TouchableOpacity>
            </TouchableOpacity>
        );
    };

    return (
        <View style={{ flex: 1, backgroundColor:  currentTheme.background , padding: 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center',  backgroundColor: currentTheme.background , padding: 10,  marginBottom: 20, }}>
                <Icon
                    name="chevron-left"
                    size={35}
                    color={currentTheme.text}
                    onPress={() => navigation.goBack()}
                />
                <Text style={{ fontSize: 19,color: currentTheme.text, fontWeight: 'bold', flex: 1, marginLeft: 10,}}>
                    My Bookmark
                </Text>
            </View>
            <ScrollView contentContainerStyle={{ paddingBottom: 50 }}>
                <View>
                    <FlatList
                        data={hotels.filter((hotel) => hotel.bookmarked)}
                        keyExtractor={(item) => item.id}
                        renderItem={renderHotel}
                        vertical={true}
                        contentContainerStyle={{ paddingVertical: 10 }}
                    />
                </View>
            </ScrollView>

            {/* Modal */}
            <Modal
                transparent={true}
                visible={modalVisible}
                animationType="fade"
                onRequestClose={() => setModalVisible(false)}>
                <View
                    style={{
                        flex: 1,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        justifyContent: 'center',
                        alignItems: 'center',
                    }}>
                    <View
                        style={{
                            width: '80%',
                            backgroundColor: '#fff',
                            borderRadius: 10,
                            padding: 20,
                            alignItems: 'center',
                        }}>
                        <Text
                            style={{
                                fontSize: 18,
                                fontWeight: 'bold',
                                color: 'black',
                                marginBottom: 20,
                            }}>
                            Remove from Bookmark?
                        </Text>
                        {selectedHotel && (
                            <View style={{flexDirection: 'row', alignItems: 'center',marginBottom: 20, }}>
                                <Image
                                    source={selectedHotel.image}
                                    style={{
                                        width: 60,
                                        height: 60,
                                        borderRadius: 10,
                                        marginRight: 15,
                                    }}
                                />
                                <View>
                                    <Text
                                        style={{
                                            fontSize: 16,
                                            fontWeight: 'bold',
                                            color: currentTheme.text,
                                        }}>
                                        {selectedHotel.name}
                                    </Text>
                                    <Text style={{ fontSize: 14, color: currentTheme.text }}>
                                        {selectedHotel.location}
                                    </Text>
                                    <Text style={{ fontSize: 14, color: currentTheme.text}}>
                                        ₹{selectedHotel.price} / night
                                    </Text>
                                </View>
                            </View>
                        )}
                        <View
                            style={{
                                flexDirection: 'row',
                                justifyContent: 'space-between',
                                width: '100%',
                            }}>
                            <TouchableOpacity
                                style={{
                                    backgroundColor: '#ddd',
                                    flex: 1,
                                    alignItems: 'center',
                                    paddingVertical: 10,
                                    borderRadius: 5,
                                    marginRight: 10,
                                }}
                                onPress={() => setModalVisible(false)}>
                                <Text style={{ fontSize: 16, color: currentTheme.text }}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={{
                                    backgroundColor: '#5CB338',
                                    flex: 1,
                                    alignItems: 'center',
                                    paddingVertical: 10,
                                    borderRadius: 5,
                                }}
                                onPress={handleRemoveBookmark}>
                                <Text style={{ fontSize: 16, color: 'white' }}>Yes, Remove</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}
