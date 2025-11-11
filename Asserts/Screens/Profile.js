import React, { useContext, useState } from 'react';
import { View, Text, Image, TouchableOpacity, Switch, ScrollView, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems';

export default function ProfileScreen({ navigation }) {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';
  const currentTheme = isDarkTheme ? darkTheme : lightTheme;
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleLogout = () => {
    setIsModalVisible(false);
    console.log("User logged out");
    navigation.navigate('Login2');
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: currentTheme.background, padding: 20 }}>
      {/* Header */}
      <View style={{ alignItems: 'center', marginBottom: 30 }}>
        <Image source={require('../Images/logo.png')} style={{ width: 80, height: 80, borderRadius: 40 }} />
        <Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 10, color: currentTheme.text }}>Abcdefgh</Text>
        <Text style={{ fontSize: 14, color: currentTheme.text || '#888', marginTop: 5 }}>Abcdefgh@gmail.com</Text>
        <TouchableOpacity
          style={{
            position: 'absolute',
            right: 100,
            bottom: 30,
            backgroundColor: 'green',
            borderRadius: 15,
            padding: 5,
          }}
          onPress={() => navigation.navigate('Editprofile')}
        >
          <Icon name="pencil" size={20} color="white" />
        </TouchableOpacity>
      </View>

      {/* Menu Items */}
      {[
        { icon: 'account-edit', label: 'Edit Profile', route: 'Editprofile' },
        { icon: 'bell-outline', label: 'Notifications', route: 'Notificationsettings' },
        { icon: 'cash', label: 'Payments' },
        { icon: 'help-circle-outline', label: 'Help Centre' },
        { icon: 'shield-outline', label: 'Privacy' },
        { icon: 'shield-check-outline', label: 'Security', route: 'Security' },
      ].map((item, index) => (
        <TouchableOpacity
          key={index}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 15,
            borderBottomWidth: 1,
            borderBottomColor: currentTheme.border || '#eee',
          }}
          onPress={() => item.route && navigation.navigate(item.route)}
          disabled={!item.route}
        >
          <Icon name={item.icon} size={24} color={currentTheme.text || '#333'} />
          <Text style={{ flex: 1, marginLeft: 20, fontSize: 16, color: currentTheme.text }}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}

      {/* Theme Switch */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 15,
          borderBottomWidth: 1,
          borderBottomColor: currentTheme.border || '#eee',
        }}
      >
        <Icon name="theme-light-dark" size={24} color={currentTheme.text || '#333'} />
        <Text style={{ flex: 1, marginLeft: 20, fontSize: 16, color: currentTheme.text }}>Dark Theme</Text>
        <Switch
          value={isDarkTheme}
          onValueChange={toggleTheme}
          thumbColor={isDarkTheme ? '#000' : '#ccc'}
          trackColor={{ false: '#ccc', true: '#666' }}
        />
      </View>

      {/* Logout */}
      <TouchableOpacity
        style={{ flexDirection: 'row', alignItems: 'center', marginTop: 20 }}
        onPress={() => setIsModalVisible(true)}
      >
        <Icon name="logout" size={24} color="red" />
        <Text style={{ flex: 1, marginLeft: 20, fontSize: 16, color: 'red' }}>Logout</Text>
      </TouchableOpacity>

      {/* Logout Modal */}
      <Modal
        transparent={true}
        visible={isModalVisible}
        animationType="slide"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          }}
        >
          <View
            style={{
              width: '80%',
              backgroundColor: currentTheme.card || 'white',
              borderRadius: 10,
              padding: 20,
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: 'bold',
                marginBottom: 10,
                color: currentTheme.text,
              }}
            >
              Confirm Logout
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: currentTheme.text,
                textAlign: 'center',
                marginBottom: 20,
              }}
            >
              Are you sure you want to log out?
            </Text>
            <View
              style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}
            >
              <TouchableOpacity
                style={{
                  flex: 1,
                  padding: 10,
                  borderRadius: 5,
                  alignItems: 'center',
                  backgroundColor: '#ccc',
                  marginHorizontal: 5,
                }}
                onPress={() => setIsModalVisible(false)}
              >
                <Text style={{ color: '#333' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  padding: 10,
                  borderRadius: 5,
                  alignItems: 'center',
                  backgroundColor: 'green',
                  marginHorizontal: 5,
                }}
                onPress={handleLogout}
              >
                <Text style={{ color: 'white' }}>Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
