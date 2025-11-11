import React, { useState,useContext } from 'react';
import { View, Text, Switch, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'

export default function Security({ navigation }) {
    const [faceID, setFaceID] = useState(false);
    const [Remember, setRemember] = useState(false);
    const [touchID, setTouchID] = useState(false);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const isDarkTheme = theme === 'dark';
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    return (
        <View style={{ flex: 1, backgroundColor: 'white', padding: 16 }}>
            {/* Header */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                <Icon name="chevron-left" size={35} color="black" onPress={() => navigation.goBack()} />
                <Text style={{ fontSize: 19, fontWeight: 'bold', flex: 1, color: 'black' }}>Security </Text>
            </View>
            {/* Notification Settings */}
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                <Text style={{ fontSize: 16, color: '#333' }}>Face Id</Text>
                <Switch value={faceID} onValueChange={setFaceID} />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                <Text style={{ fontSize: 16, color: '#333' }}>Remember me</Text>
                <Switch value={Remember} onValueChange={setRemember} />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                <Text style={{ fontSize: 16, color: '#333' }}>Touch ID</Text>
                <Switch value={touchID} onValueChange={setTouchID} />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                <Text style={{ fontSize: 16, color: '#333' }}>Google Authenticator</Text>
                <Icon name='chevron-right' size={29} color={'green'}></Icon>
            </View>


        </View>
    );
}
