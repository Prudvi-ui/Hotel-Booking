import React, { useState, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, Modal, FlatList, Image, ScrollView, } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import DatePicker from 'react-native-date-picker';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'
const countries = [
  { code: '+91', name: 'India', flag: '🇮🇳', maxLength: 10 },
  { code: '+1', name: 'United States', flag: '🇺🇸', maxLength: 10 },
  { code: '+44', name: 'United Kingdom', flag: '🇬🇧', maxLength: 11 },
  { code: '+61', name: 'Australia', flag: '🇦🇺', maxLength: 9 },
];

export default function EditProfile({ navigation }) {
  const [isPictureModalVisible, setPictureModalVisible] = useState(false);
  const [dateOfBirth, setDateOfBirth] = useState(new Date());
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const [gender, setGender] = useState(null);
  const [isGenderDropdownVisible, setGenderDropdownVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [isCountryModalVisible, setCountryModalVisible] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

  const handlePhoneNumberChange = (text) => {
    if (text.length <= selectedCountry.maxLength) {
      setPhoneNumber(text);
    }
  };
  const formatDate = (date) => {
    const day = date.getDate();
    const month = date.toLocaleString('default', { month: 'long' });
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };

  return (
    <View style={{ flex: 1, backgroundColor: currentTheme.background, padding: 16 }}>
      {/* Header */}
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
        <Icon name="chevron-left" size={35} color={currentTheme.text} onPress={() => navigation.goBack()} />
        <Text style={{ fontSize: 19, fontWeight: 'bold', flex: 1, color: currentTheme.text }}>Edit Profile</Text>
      </View>

      <ScrollView>
        {/* Profile Picture */}
        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <TouchableOpacity onPress={() => setPictureModalVisible(true)}>
            <Image
              source={require('../Images/logo.png')}
              style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: '#ccc' }}
            />
            <View style={{ position: 'absolute', bottom: 0, right: 10, backgroundColor: 'green', borderRadius: 50, padding: 5 }}>
              <Icon name="pencil" size={20} color={currentTheme.text} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Input Fields */}
        <TextInput style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 16 }} placeholder="Full Name" placeholderTextColor={currentTheme.text}/>
        <TextInput style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 16 }} placeholder="Nickname"  placeholderTextColor={currentTheme.text}/>

        {/* Date of Birth */}
        <TouchableOpacity
          style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 16 }}
          onPress={() => setDatePickerVisible(true)}
        >
          <Text style={{ color:currentTheme.text }}>
            {formatDate(dateOfBirth) || 'Date, Month, Year'}
          </Text>
        </TouchableOpacity>


        {/* Email */}
        <TextInput
          style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 16, color: currentTheme.text }}
          placeholder="Email"
          keyboardType="email-address"
          placeholderTextColor={currentTheme.text}
        />

        {/* Mobile Number */}
        <View style={{ flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 16 }}>
          <TouchableOpacity
            style={{ flexDirection: 'row', alignItems: 'center' }}
            onPress={() => setCountryModalVisible(true)}
          >
            <Text style={{ fontSize: 24 }}>{selectedCountry.flag}</Text>
            <Text style={{ marginLeft: 8, marginRight: 8 }}>{selectedCountry.code}</Text>
            <Icon name="chevron-down" size={24} color={currentTheme.text} />
          </TouchableOpacity>

          <View
            style={{
              height: '100%',
              width: 1,
              backgroundColor: '#ccc',
              marginHorizontal: 8,
            }}
          />

          <TextInput
            style={{ flex: 1, padding: 0 }}
            placeholder="Phone Number"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={handlePhoneNumberChange}
            placeholderTextColor={currentTheme.text}

          />
        </View>

        {/* Gender */}
        <TouchableOpacity
          style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 16 }}
          onPress={() => setGenderDropdownVisible(!isGenderDropdownVisible)}
        >
          <Text style={{ color: gender ? '#000' : '#aaa' }}>{gender || 'Gender'}</Text>
        </TouchableOpacity>
        {isGenderDropdownVisible && (
          <View style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, marginTop: -16 }}>
            {['Male', 'Female', 'Other'].map((item) => (
              <TouchableOpacity
                key={item}
                onPress={() => {
                  setGender(item);
                  setGenderDropdownVisible(false);
                }}
              >
                <Text style={{ padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' }}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Update Button */}
        <TouchableOpacity style={{ backgroundColor: 'green', padding: 15, borderRadius: 8, alignItems: 'center' }}>
          <Text style={{ color: currentTheme.text, fontSize: 16, fontWeight: 'bold' }}>Update</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Picture Modal */}
      <Modal visible={isPictureModalVisible} transparent={true} animationType="slide">
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <View style={{ backgroundColor: 'white', borderRadius: 8, padding: 16, width: '80%' }}>
            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', padding: 10 }}>
              <Icon name="camera" size={24} color={currentTheme.text} />
              <Text style={{ fontSize: 16, marginLeft: 10 }}>Take a Picture</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', padding: 10 }}>
              <Icon name="image" size={24} color={currentTheme.text} />
              <Text style={{ fontSize: 16, marginLeft: 10 }}>Choose from Gallery</Text>
            </TouchableOpacity>
            <TouchableOpacity style={{ alignItems: 'center', marginTop: 10 }} onPress={() => setPictureModalVisible(false)}>
              <Text style={{ color: 'blue', fontSize: 16 }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Country Modal */}
      <Modal visible={isCountryModalVisible} animationType="slide" transparent={true}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <View style={{ backgroundColor: 'white', borderRadius: 8, padding: 16, width: '80%' }}>
            <FlatList
              data={countries}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={{ flexDirection: 'row', alignItems: 'center', padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' }}
                  onPress={() => {
                    setSelectedCountry(item);
                    setCountryModalVisible(false);
                  }}
                >
                  <Text style={{ fontSize: 24 }}>{item.flag}</Text>
                  <Text style={{ flex: 1, fontSize: 16, marginLeft: 8 }}>{item.name}</Text>
                  <Text style={{ fontSize: 16 }}>{item.code}</Text>
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity style={{ alignItems: 'center', marginTop: 10 }} onPress={() => setCountryModalVisible(false)}>
              <Text style={{ color: 'blue', fontSize: 16 }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Date Picker */}
      <DatePicker
        modal
        open={isDatePickerVisible}
        date={dateOfBirth}
        mode="date"
        onConfirm={(date) => {
          setDateOfBirth(date);
          setDatePickerVisible(false);
        }}
        onCancel={() => setDatePickerVisible(false)}
      />
    </View>
  );
}
