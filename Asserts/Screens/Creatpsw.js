import { View, Text, TextInput, TouchableOpacity, Alert, Image, Animated, Easing, ScrollView, } from 'react-native';
import React, { useState, useRef ,useContext} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'
export default function CreatePassword({ navigation }) {
  const [visible, setVisible] = useState(false);
  const [visibled, setVisibled] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const shakeAnimation = useRef(new Animated.Value(0)).current;
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
  // Validate inputs
  const handleSave = () => {
    if (!password || !confirmPassword) {
      shakeInput();
      Alert.alert('Error', 'Both fields are required.');
      return;
    }

    if (password !== confirmPassword) {
      shakeInput();
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      shakeInput();
      Alert.alert('Error', 'Password must be at least 6 characters long.');
      return;
    }

    Alert.alert('Success', 'Password created successfully!');
    navigation.navigate('Login2');
  };

  // Shake animation for validation errors
  const shakeInput = () => {
    Animated.sequence([
      Animated.timing(shakeAnimation, {
        toValue: 10,
        duration: 50,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: -10,
        duration: 50,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnimation, {
        toValue: 0,
        duration: 50,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={{ flex: 1, backgroundColor: currentTheme.background }}>
      {/* Header with back icon */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 10,
          marginBottom: 20,
        }}
      >
        <Icon
          name="chevron-left"
          size={35}
          color={currentTheme.text}
          onPress={() => navigation.navigate('Forgotpsw')}
        />
        <Text
          style={{
            fontSize: 19,
            color: currentTheme.text,
            fontWeight: 'bold',
            flex: 1,
            textAlign: 'center',
          }}
        >
          Create New Password
        </Text>
      </View>

      {/* Shield Image */}
      <ScrollView>
        <Image
          source={require('../Images/shield.png')}
          resizeMode="cover"
          style={{
            alignSelf: 'center',
            width: 250,
            height: 250,
            marginTop: 70,
          }}
        />

        {/* Animated TextInput Container */}
        <Animated.View
          style={{
            transform: [{ translateX: shakeAnimation }],
            paddingHorizontal: 20,
          }}
        >
          <Text style={{ marginTop: 20, color: currentTheme.text, fontWeight: 'bold' }}>
            Create Your New Password
          </Text>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 10,
              borderWidth: 1,
              borderColor: 'black',
              borderRadius: 30,
              paddingHorizontal: 10,
            }}
          >
            <Icon name="lock" size={24} color={currentTheme.text} />
            <TextInput
              placeholder="Enter Password"
              placeholderTextColor="black"
              secureTextEntry={!visible}
              style={{ flex: 1, marginLeft: 10 }}
              value={password}
              onChangeText={setPassword}
            />
            <Icon
              name={visible ? 'eye-off-outline' : 'eye-outline'}
              size={24}
              color="black"
              onPress={() => setVisible(!visible)}
            />
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 10,
              borderWidth: 1,
              borderColor: 'black',
              borderRadius: 30,
              paddingHorizontal: 10,
            }}
          >
            <Icon name="lock" size={24} color={currentTheme.text} />
            <TextInput
              placeholder="Confirm Password"
              placeholderTextColor="black"
              secureTextEntry={!visibled}
              style={{ flex: 1, marginLeft: 10 }}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />
            <Icon
              name={visibled ? 'eye-off-outline' : 'eye-outline'}
              size={24}
              color={currentTheme.text}
              onPress={() => setVisibled(!visibled)}
            />
          </View>
        </Animated.View>

        {/* Save Button */}
        <TouchableOpacity
          style={{
            backgroundColor: currentTheme.background,
            width: 200,
            alignSelf: 'center',
            marginTop: 25,
            borderRadius: 30,
          }}
          onPress={handleSave}
        >
          <Text
            style={{
              color: currentTheme.text,
              fontSize: 18,
              fontWeight: 'bold',
              padding: 10,
              textAlign: 'center',
            }}
          >
            Save
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
