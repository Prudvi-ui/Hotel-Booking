import React,{useContext}from 'react';
import { View, TouchableOpacity, Text, Image, ScrollView } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import { Card } from 'react-native-paper';
import Swiper from 'react-native-swiper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'

export default function Hoteldetails({ navigation }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
  
  const hotelImg = [
    { id: 1, image: require('../Images/h1.jpg') },
    { id: 2, image: require('../Images/h2.jpg') },
    { id: 3, image: require('../Images/h3.jpg') },
    { id: 4, image: require('../Images/h4.jpg') }
  ];
  const gallery = [
    { id: 1, image: require('../Images/h1.jpg') },
    { id: 2, image: require('../Images/h2.jpg') },
    { id: 3, image: require('../Images/h3.jpg') },
    { id: 4, image: require('../Images/h4.jpg') },
    { id: 5, image: require('../Images/h5.jpg') },
    { id: 6, image: require('../Images/h8.jpg') }
  ];
  const galleryItem = ({ item }) => {
    return (
      <View>
        <Image source={item.image} style={{ width: 100, height: 100, borderRadius: 15, margin: 5 }} />
      </View>
    )
  }

  const reviews = [
    {
      id: '1',
      name: 'Jenny Wilson',
      date: 'Dec 10, 2024',
      rating: 5,
      comment: 'Very nice and comfortable hotel, thank you for accompanying my vacation!',
      image: require('../Images/h1.jpg'),
    },
    {
      id: '2',
      name: 'Guy Hawkins',
      date: 'Dec 10, 2024',
      rating: 4,
      comment: 'Very beautiful hotel, my family and I are very satisfied with the service!',
      image: require('../Images/h2.jpg'),
    },
    {
      id: '3',
      name: 'Kristin Watson',
      date: 'Dec 09, 2024',
      rating: 5,
      comment: 'The rooms are very comfortable and the natural views are amazing, can’t wait to come back again!',
      image: require('../Images/h3.jpg'),
    },
  ];

  const renderReviewItem = ({ item }) => (
    <View style={{ flexDirection: 'row', backgroundColor: 'white', marginBottom: 10, padding: 10, borderRadius: 10, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 1, elevation: 2 }}>
      <Image source={item.image} style={{ width: 50, height: 50, borderRadius: 25, marginRight: 10 }} />
      <View style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{item.name}</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ fontWeight: 'bold', color: 'green', marginRight: 5 }}>{item.rating}</Text>
            <Icon name="star" size={20} color="green" />
          </View>
        </View>
        <Text style={{ color: 'gray', fontSize: 12 }}>{item.date}</Text>
        <Text style={{ marginTop: 5 }}>{item.comment}</Text>
      </View>
    </View>
  );
  return (
    <View style={{ flex: 1, backgroundColor: 'white', }}>
      <ScrollView>
        {/* <Swiper
          style={{}}
          showsPagination={true}
          loop={true}
          autoplay={true}
          autoplayTimeout={4}
          paginationStyle={{ bottom: -20 }}
          dotStyle={{ backgroundColor: 'red', width: 8, height: 8, borderRadius: 4, marginHorizontal: 3 }}
          activeDotStyle={{ backgroundColor: 'white', width: 10, height: 10, borderRadius: 5, marginHorizontal: 3 }}
        >
          {hotelImg.map(item => (
            <View key={item.id} style={{ alignItems: 'center' }}>
              <Card style={{ width: '100%' }}>
                <Card.Cover source={item.image} resizeMode="stretch" style={{ height: 250, borderRadius: 10 }} />
              </Card>
            </View>
          ))}
        </Swiper> */}


        <Swiper
          style={{ height: 220 }}
          showsPagination={true}
          loop={true}
          autoplay={true}
          autoplayTimeout={8}
          paginationStyle={{ bottom: -20 }}>
          {hotelImg.map(item => (
            <View key={item.id} style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Card style={{ width: '100%', height: 220, borderRadius: 10, overflow: 'hidden' }}>
                <Card.Cover source={item.image} resizeMode="cover" style={{ height: 220, width: '100%' }} />
              </Card>
            </View>
          ))}
        </Swiper>

        {/* Top Icons */}
        <View style={{ position: 'absolute', top: 10, left: 10, right: 10, flexDirection: 'row', justifyContent: 'space-between' }}>
          <TouchableOpacity style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)', padding: 10, borderRadius: 20 }}>
            <Icon name="chevron-left" size={28} color="white" onPress={() => navigation.goBack()} />
          </TouchableOpacity>
          <View style={{ flexDirection: 'row', backgroundColor: 'rgba(0, 0, 0, 0.6)', padding: 10, borderRadius: 20 }}>
            <TouchableOpacity>
              <Icon name="bookmark-outline" size={28} color="white" />
            </TouchableOpacity>
            <TouchableOpacity style={{ marginLeft: 10 }}>
              <Icon name="dots-vertical" size={28} color="white" />
            </TouchableOpacity>
          </View>
        </View>



        <View style={{ padding: 20, flex: 1, }}>
          <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 24, marginBottom: 5 }}>Novotel Hotel</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
            <Icon name="map-marker" size={20} color="green" />
            <Text style={{ marginLeft: 5, color: 'gray', fontSize: 16 }}>Vizag, Beach Road, 554466</Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 20, backgroundColor: 'black', padding: 10, borderRadius: 10 }}>
            <Text style={{ fontWeight: 'bold', fontSize: 18, color: 'white' }}>Gallery Photos</Text>
            <TouchableOpacity style={{}} onPress={() => navigation.navigate('Gallery')}>
              <Text style={{ fontWeight: 'bold', fontSize: 18, color: 'white', }}>See all</Text>
            </TouchableOpacity>
          </View>
          <View>
            <FlatList
              data={gallery.slice(0, 5)}
              renderItem={galleryItem}
              horizontal={true}

            />
          </View>

          <View style={{ marginTop: 20 }}>
            <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 20 }}>Details</Text>


            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 25, marginTop: 20 }}>

              <View style={{ alignItems: 'center', gap: 8 }}>
                <Icon name="warehouse" size={28} color="green" />
                <Text>Hotels</Text>
              </View>

              <View style={{ alignItems: 'center', gap: 8 }}>
                <Icon name="bed" size={28} color="green" />
                <Text>4 Bedrooms</Text>
              </View>

              <View style={{ alignItems: 'center', gap: 8 }}>
                <Icon name="bathtub" size={28} color="green" />
                <Text>2 Bathrooms</Text>
              </View>

              <View style={{ alignItems: 'center', gap: 8 }}>
                <Icon name="floor-plan" size={28} color="green" />
                <Text>4000 sqft</Text>
              </View>
            </View>
            <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 20, marginTop: 20 }}>Description</Text>
            <Text>
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
              when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </Text>
            <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 20, marginTop: 20 }}>Facilites</Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 25, marginTop: 20 }}>

              <View style={{ alignItems: 'center', gap: 8 }}>
                <Icon name="pool" size={28} color="green" />
                <Text>Swimming pool</Text>
              </View>

              <View style={{ alignItems: 'center', gap: 8 }}>
                <Icon name="wifi" size={28} color="green" />
                <Text>Wifi</Text>
              </View>

              <View style={{ alignItems: 'center', gap: 8 }}>
                <Icon name="silverware-fork-knife" size={28} color="green" />
                <Text>Restaurant</Text>
              </View>

              <View style={{ alignItems: 'center', gap: 8 }}>
                <Icon name="car-brake-parking" size={28} color="green" />
                <Text>Parking</Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 15, marginTop: 10 }}>

              <View style={{ alignItems: 'center', gap: 8 }}>
                <Icon name="shield-home" size={28} color="green" />
                <Text>Meetingroom</Text>
              </View>

              <View style={{ alignItems: 'center', gap: 8 }}>
                <Icon name="elevator-passenger" size={28} color="green" />
                <Text>Elevator</Text>
              </View>

              <View style={{ alignItems: 'center', gap: 8 }}>
                <Icon name="dumbbell" size={28} color="green" />
                <Text>Fitness Center</Text>
              </View>

              <View style={{ alignItems: 'center', gap: 8 }}>
                <Icon name="store-24-hour" size={28} color="green" />
                <Text>24 Hrs Open</Text>
              </View>
            </View>

            <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 20, marginTop: 20 }}>Location</Text>
            <Image source={require('../Images/map.png')} style={{ width: '100%', marginTop: 10, borderRadius: 20 }}></Image>
          </View>
        </View>
        {/* Reviews Section */}
        <View style={{ padding: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10 }}>Review</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Reviews')}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: 'green' }}>See All</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={reviews}
            renderItem={renderReviewItem}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
          />
        </View>
        {/* <TouchableOpacity style={{ width: '85%',alignSelf: 'center', borderRadius: 10,  backgroundColor: '#cdffcd' }}>
          <View style={{ alignItems: 'center', flexDirection: 'row', alignSelf: 'center' }}>
            <Text style={{ color: 'green', textAlign: 'center', padding: 7, fontWeight: 'bold', fontSize: 20 }}>More</Text>
            <Icon name='chevron-down' size={25} color='green'></Icon>
          </View>
        </TouchableOpacity> */}


      </ScrollView>
      <View style={{ alignItems: 'center', flexDirection: 'row', alignSelf: 'center', gap: 10, marginTop: 25, marginBottom: 30 }}>

        <View style={{ alignItems: 'center', flexDirection: 'row' }}>
          <Text style={{ color: 'green', fontWeight: 'bold', fontSize: 25 }}> ₹2000 /</Text>
          <Text style={{ color: 'black', fontWeight: 'bold', fontSize: 16 }}> 1night</Text>

        </View>
        <TouchableOpacity style={{ width: '50%', borderWidth: 1, alignSelf: 'center', borderRadius: 20, borderColor: 'green', backgroundColor: 'green' }} onPress={()=>navigation.navigate("Payment")}>
          <Text style={{ color: 'white', textAlign: 'center', padding: 7, fontWeight: 'bold', fontSize: 20 }}>Book Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
