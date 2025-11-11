import React, { useState, useEffect,useContext } from 'react';
import { View, Text, TouchableOpacity, Alert, ScrollView, TextInput, Animated, Easing } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'

export default function Signup({ navigation }) {
    const [name, setName] = useState('');
    const [number, setNumber] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isReferralChecked, setIsReferralChecked] = useState(false);
    const [referralCode, setReferralCode] = useState('');
    const [isWhatsAppChecked, setIsWhatsAppChecked] = useState(false);
    const [selectedGender, setSelectedGender] = useState(null);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const isDarkTheme = theme === 'dark';
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    const [animation] = useState(new Animated.Value(0));

    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validateNumber = (number) => /^[0-9]{10}$/.test(number);
    const validatePassword = (password) =>
        /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

    const handleRegister = () => {
        if (!name || !email || !number || !password || !confirmPassword) {
            Alert.alert('Error', 'Please fill in all the fields');
            return;
        }
        if (!validateEmail(email)) {
            Alert.alert('Error', 'Please enter a valid email');
            return;
        }
        if (!validatePassword(password)) {
            Alert.alert('Error', 'Password must be at least 8 characters, include a letter, a number, and a special character.');
            return;
        }
        if (!validateNumber(number)) {
            Alert.alert('Error', 'Please enter a valid 10-digit mobile number');
            return;
        }
        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }
        Alert.alert('Success', 'Registration successful');
        navigation.navigate('Home');
    };

    const startAnimation = () => {
        Animated.timing(animation, {
            toValue: 1,
            duration: 1000,
            easing: Easing.ease,
            useNativeDriver: true,
        }).start();
    };

    useEffect(() => {
        startAnimation();
    }, []);

    const inputTranslateY = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [50, 0],
    });

    return (
        <Animated.View
            style={{
                flex: 1,
                backgroundColor: 'white',
                transform: [{ translateY: inputTranslateY }],
            }}
        >
            {/* Header */}
            <View
                style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    backgroundColor: 'white',
                    padding: 10,
                    marginBottom: 20,
                }}
            >
                <Icon
                    name="chevron-left"
                    size={35}
                    color="black"
                    onPress={() => navigation.navigate('Login2')}
                />
                <Text
                    style={{
                        fontSize: 19,
                        color: 'black',
                        fontWeight: 'bold',
                        flex: 1,
                        marginLeft: 10,
                    }}
                >
                    SIGN UP
                </Text>
            </View>

            <ScrollView>
                <Text
                    style={{
                        color: '#5CB338',
                        fontSize: 22,
                        fontWeight: 'bold',
                        alignSelf: 'center',
                        marginVertical: 20,
                    }}
                >
                    Create Your Account
                </Text>

                {/* Input Fields */}
                {[
                    { placeholder: 'Full Name', value: name, onChangeText: setName },
                    { placeholder: 'Phone Number', value: number, onChangeText: setNumber },
                    { placeholder: 'Enter Email Address', value: email, onChangeText: setEmail },
                    { placeholder: 'Password', value: password, onChangeText: setPassword, secureTextEntry: true },
                    { placeholder: 'Re-enter Password', value: confirmPassword, onChangeText: setConfirmPassword, secureTextEntry: true },
                ].map((input, index) => (
                    <Animated.View
                        key={index}
                        style={{
                            marginTop: 10,
                            opacity: animation,
                            transform: [{ translateY: inputTranslateY }],
                        }}
                    >
                        <TextInput
                            placeholder={input.placeholder}
                            value={input.value}
                            onChangeText={input.onChangeText}
                            secureTextEntry={input.secureTextEntry || false}
                            placeholderTextColor="#888"
                            style={{
                                borderRadius: 10,
                                paddingLeft: 15,
                                width: '90%',
                                alignSelf: 'center',
                                borderColor: '#5CB338',
                                borderWidth: 1,
                                backgroundColor: 'white',
                            }}
                        />
                    </Animated.View>
                ))}

                {/* Gender Selection */}
                <View style={{ marginHorizontal: 20, marginTop: 20 }}>
                    <Text style={{ fontSize: 18, fontWeight: 'bold', marginVertical: 10 }}>Gender</Text>
                    <View style={{ flexDirection: 'row', gap: 15 }}>
                        {['Male', 'Female', 'Other'].map((gender) => (
                            <TouchableOpacity
                                key={gender}
                                onPress={() => setSelectedGender(gender)}
                                style={{
                                    padding: 10,
                                    backgroundColor: selectedGender === gender ? '#5CB338' : '#f0f0f0',
                                    borderRadius: 10,
                                }}
                            >
                                <Text>{gender}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* WhatsApp Updates */}
                <TouchableOpacity
                    style={{ flexDirection: 'row', alignItems: 'center', margin: 10 }}
                    onPress={() => setIsWhatsAppChecked(!isWhatsAppChecked)}
                >
                    <Text>{isWhatsAppChecked ? '✅' : '⬜'} Receive updates on WhatsApp</Text>
                </TouchableOpacity>

                {/* Referral Code */}
                <TouchableOpacity
                    style={{ flexDirection: 'row', alignItems: 'center', margin: 10 }}
                    onPress={() => setIsReferralChecked(!isReferralChecked)}
                >
                    <Text>{isReferralChecked ? '✅' : '⬜'} Have a referral code?</Text>
                </TouchableOpacity>
                {isReferralChecked && (
                    <TextInput
                        placeholder="Enter your referral code"
                        value={referralCode}
                        onChangeText={setReferralCode}
                        style={{
                            borderWidth: 1,
                            borderColor: '#5CB338',
                            borderRadius: 10,
                            padding: 10,
                            marginVertical: 10,
                            width: '90%',
                            alignSelf: 'center',
                        }}
                    />
                )}

                {/* Submit Button */}
                <Animated.View style={{ opacity: animation, transform: [{ translateY: inputTranslateY }] }}>
                    <TouchableOpacity
                        style={{
                            backgroundColor: '#5CB338',
                            width: 200,
                            alignSelf: 'center',
                            marginTop: 25,
                            borderRadius: 30,
                        }}
                        onPress={handleRegister}
                    >
                        <Text
                            style={{
                                color: 'white',
                                fontSize: 18,
                                fontWeight: 'bold',
                                padding: 10,
                                textAlign: 'center',
                            }}
                        >
                            Save
                        </Text>
                    </TouchableOpacity>
                </Animated.View>
            </ScrollView>
        </Animated.View>
    );
}
