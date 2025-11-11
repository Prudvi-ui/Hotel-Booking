import React, { useState, useCallback,useContext } from 'react';
import { View, Text, TouchableOpacity, Image, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'
const reviews = [
    {
        id: '1',
        name: 'Jenny Wilson',
        date: 'Dec 10, 2024',
        review: 'Very nice and comfortable hotel, thank you for accompanying my vacation!',
        rating: 5,
        image: require('../Images/h1.jpg'),
    },
    {
        id: '2',
        name: 'Guy Hawkins',
        date: 'Dec 10, 2024',
        review: 'Very beautiful hotel, my family and I are very satisfied with the service!',
        rating: 4,
        image: require('../Images/h2.jpg'),
    },
    {
        id: '3',
        name: 'Kristin Watson',
        date: 'Dec 09, 2024',
        review: 'The rooms are very comfortable and the natural views are amazing, can’t wait to come back again!',
        rating: 5,
        image: require('../Images/h3.jpg'),
    },
    {
        id: '4',
        name: 'Darrell Steward',
        date: 'Dec 08, 2024',
        review: 'Extraordinary! I am very happy with the facilities and services provided! Highly recommended.',
        rating: 5,
        image: require('../Images/h4.jpg'),
    },
];

export default function ReviewScreen({ navigation }) {
    const [selectedFilter, setSelectedFilter] = useState('All');
    const [filteredReviews, setFilteredReviews] = useState(reviews);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const isDarkTheme = theme === 'dark';
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const handleFilterChange = useCallback((filter) => {
        setSelectedFilter(filter);
        setFilteredReviews(
            filter === 'All'
                ? reviews
                : reviews.filter((review) => review.rating === parseInt(filter))
        );
    }, []);

    const renderReviewCard = useCallback(({ item }) => (
        <View
            style={{
                backgroundColor: '#fff',
                borderRadius: 10,
                padding: 15,
                marginBottom: 10,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 5,
                elevation: 2,
            }}
        >
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 10,
                }}
            >
                <Image
                    source={item.image}
                    style={{ width: 50, height: 50, borderRadius: 25 }}
                />
                <View style={{ marginLeft: 10, flex: 1 }}>
                    <Text
                        style={{
                            fontSize: 16,
                            fontWeight: 'bold',
                            color: 'black',
                        }}
                    >
                        {item.name}
                    </Text>
                    <Text style={{ fontSize: 12, color: 'gray' }}>
                        {item.date}
                    </Text>
                </View>
                <View
                    style={{
                        backgroundColor: 'green',
                        paddingVertical: 3,
                        paddingHorizontal: 10,
                        borderRadius: 15,
                    }}
                >
                    <Text
                        style={{
                            color: 'white',
                            fontSize: 14,
                            fontWeight: 'bold',
                        }}
                    >
                        {item.rating}⭐
                    </Text>
                </View>
            </View>
            <Text style={{ fontSize: 14, color: 'black' }}>{item.review}</Text>
        </View>
    ), []);

    return (
        <View style={{ flex: 1, backgroundColor: '#f5f5f5', paddingHorizontal: 10, paddingTop: 10 }}>

            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 20,
                }}
            >
                <Icon
                    name="chevron-left"
                    size={35}
                    color="black"
                    onPress={() => navigation.goBack()}
                />
                <Text
                    style={{
                        fontSize: 19,
                        fontWeight: 'bold',
                        flex: 1,
                        color: 'black',
                        // textAlign: 'center',
                    }}
                >
                    Reviews
                </Text>
            </View>


            <FlatList
                horizontal
                data={['All', '5⭐', '4⭐', '3⭐', '2⭐', '1⭐']}
                keyExtractor={(item) => item}
                // showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                    flexDirection: 'row',
                    // justifyContent: 'space-between',
                    marginBottom: 10,
                    gap: 15,
                }}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() => handleFilterChange(item)}
                        activeOpacity={0.8}
                        style={{
                            width: 40,
                            height: 40,
                            borderRadius: 20,
                            borderWidth: 1,
                            borderColor: 'green',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: item === selectedFilter ? 'green' : '#fff',
                        }}
                    >
                        <Text
                            style={{
                                color: item === selectedFilter ? '#fff' : 'green',
                                fontWeight: 'bold',
                            }}
                        >
                            {item}
                        </Text>
                    </TouchableOpacity>
                )}
            />


            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 15,
                }}
            >
                <Text
                    style={{
                        fontSize: 16,
                        fontWeight: 'bold',
                        color: 'black',
                    }}
                >
                    Rating
                </Text>
                <Text
                    style={{
                        fontSize: 16,
                        color: 'orangered',
                        marginHorizontal: 5,
                    }}
                >
                    ⭐ 4.8
                </Text>
                <Text style={{ fontSize: 14, color: 'gray' }}>
                    (4,981 reviews)
                </Text>
            </View>


            <FlatList
                data={filteredReviews}
                keyExtractor={(item) => item.id}
                renderItem={renderReviewCard}
            />
        </View>
    );
}
