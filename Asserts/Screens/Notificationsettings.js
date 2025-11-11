import React, { useState ,useContext} from 'react';
import { View, Text, Switch, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'

export default function Notificationsettings({ navigation }) {
    const [generalNotification, setGeneralNotification] = useState(true);
    const [sound, setSound] = useState(false);
    const [vibrate, setVibrate] = useState(false);
    const [appUpdates, setAppUpdates] = useState(true);
    const [newServiceAvailable, setNewServiceAvailable] = useState(false);
    const [newTipsAvailable, setNewTipsAvailable] = useState(false);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const isDarkTheme = theme === 'dark';
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;

    return (
        <View style={{ flex: 1, backgroundColor: 'white', padding: 16 }}>
            {/* Header */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                <Icon name="chevron-left" size={35} color="black" onPress={() => navigation.goBack()} />
                <Text style={{ fontSize: 19, fontWeight: 'bold', flex: 1, color: 'black' }}>Notifications </Text>
            </View>
            {/* Notification Settings */}
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                <Text style={{ fontSize: 16, color: '#333' }}>General Notification</Text>
                <Switch value={generalNotification} onValueChange={setGeneralNotification} />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                <Text style={{ fontSize: 16, color: '#333' }}>Sound</Text>
                <Switch value={sound} onValueChange={setSound} />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                <Text style={{ fontSize: 16, color: '#333' }}>Vibrate</Text>
                <Switch value={vibrate} onValueChange={setVibrate} />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                <Text style={{ fontSize: 16, color: '#333' }}>App Updates</Text>
                <Switch value={appUpdates} onValueChange={setAppUpdates} />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                <Text style={{ fontSize: 16, color: '#333' }}>New Service Available</Text>
                <Switch value={newServiceAvailable} onValueChange={setNewServiceAvailable} />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
                <Text style={{ fontSize: 16, color: '#333' }}>New tips available</Text>
                <Switch value={newTipsAvailable} onValueChange={setNewTipsAvailable} />
            </View>
        </View>
    );
}
