import { View, Text, Image, TouchableOpacity } from 'react-native';
import React,{useContext} from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'

export default function Forgotpsw({ navigation }) {
const { theme, toggleTheme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    return (
        <View style={{ backgroundColor: currentTheme.background, flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', padding: 10, marginBottom: 20 }}>
                <Icon
                    name="chevron-left"
                    size={35}
                    color={currentTheme.text}
                    onPress={() => navigation.navigate('Login2')}
                />
                <Text style={{ fontSize: 19, color: currentTheme.text, fontWeight: 'bold', flex: 1 }}>
                    Forgot Password
                </Text>
            </View>

            <Image
                source={require('../Images/lock.png')}
                resizeMode="cover"
                style={{ alignSelf: 'center', width: 250, height: 250, marginTop: 70 }}
            />

            <Text style={{ marginHorizontal: 30, marginBottom: 20, textAlign: 'center' }}>
                Click which contact details should we use to reset your password
            </Text>

            <TouchableOpacity
                style={{
                    borderColor: '#5CB338',
                    borderWidth: 1,
                    padding: 10,
                    borderRadius: 15,
                    width: '90%',
                    alignSelf: 'center',
                    marginTop: 10,
                }}
                onPress={() => navigation.navigate('Otp', { mode: 'email' })}
            >
                <Text style={{ color: currentTheme.text, fontWeight: 'bold', fontSize: 19 }}>Via Email</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={{
                    borderColor: '#5CB338',
                    borderWidth: 1,
                    padding: 10,
                    borderRadius: 15,
                    width: '90%',
                    alignSelf: 'center',
                    marginTop: 15,
                }}
                onPress={() => navigation.navigate('Otp', { mode: 'mobile' })} 
            >
                <Text style={{ color: currentTheme.text, fontWeight: 'bold', fontSize: 19 }}>Via Phone Number</Text>
            </TouchableOpacity>
        </View>
    );
}
