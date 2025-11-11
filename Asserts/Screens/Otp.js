// import { View, Text, TextInput, TouchableOpacity } from 'react-native';
// import React, { useState } from 'react';
// import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// export default function OtpScreen({ navigation }) {
//     const [otp, setOtp] = useState('');

//     const handleOtpChange = (text) => {
//         setOtp(text);
//     };

//     const handleSubmit = () => {

//     };

//     const handleResendOtp = () => {

//     };

//     return (
//         <View style={{ flex: 1, backgroundColor: 'white', }}>
//             <View style={{
//                 flexDirection: 'row', alignItems: 'center', backgroundColor: '#0BDA51', padding: 15,   marginBottom: 20,
//             }}>
//                 <Icon
//                     name='less-than'
//                     size={20}
//                     color='white'
//                     style={{ marginRight: 10 }}
//                     onPress={() => navigation.navigate('Login')}
//                 />
//                 <Text style={{
//                     fontSize: 20,  color: 'white', fontWeight: 'bold', flex: 1, }}>
//                     Login Using OTP
//                 </Text>
//             </View>
//             <Text style={{fontSize: 16,color: '#333',marginBottom: 20,textAlign:'center',marginTop:50}}>
//                 Please check the OTP sent to your mobile number
//             </Text>
//             <View style={{flexDirection: 'row',justifyContent: 'center',marginBottom: 20}}>
//                 <TextInput style={{borderWidth: 1,borderColor: '#ddd',fontSize: 20,textAlign: 'center',width: 60,marginHorizontal: 5}}
//                     keyboardType='number-pad'
//                     maxLength={6}
//                     onChangeText={handleOtpChange}
//                     value={otp}
//                 />
//                  <TextInput style={{borderWidth: 1,borderColor: '#ddd',fontSize: 20,textAlign: 'center',width: 60,marginHorizontal: 5}}
//                     keyboardType='number-pad'
//                     maxLength={6}
//                     onChangeText={handleOtpChange}
//                     value={otp}
//                 />

//                 <TextInput style={{borderWidth: 1,borderColor: '#ddd',fontSize: 20,textAlign: 'center',width: 60,marginHorizontal: 5}}
//                     keyboardType='number-pad'
//                     maxLength={6}
//                     onChangeText={handleOtpChange}
//                     value={otp}
//                 />

//                 <TextInput style={{borderWidth: 1,borderColor: '#ddd',fontSize: 20,textAlign: 'center',width: 60,marginHorizontal: 5}}
//                     keyboardType='number-pad'
//                     maxLength={6}
//                     onChangeText={handleOtpChange}
//                     value={otp}/>


//             </View>
//             <TouchableOpacity style={{backgroundColor: 'orange',padding: 10,borderRadius: 8,alignItems: 'center',marginBottom: 20,width:150,alignItems:'center',alignSelf:'center'}}
//                 onPress={handleSubmit}
//             >
//                 <Text style={{color: 'white',fontSize: 16,fontWeight: 'bold'}}>Verify OTP</Text>
//             </TouchableOpacity>
//             <TouchableOpacity style={{alignItems: 'center'}}onPress={handleResendOtp}>
//                 <Text style={{color: 'orange',fontSize: 16}}>
//                     Resend OTP
//                 </Text>
//             </TouchableOpacity>
//         </View>
//     );
// }

import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import React, { useState, useRef, useEffect,useContext } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'
export default function OtpScreen({ route, navigation }) {
    const { mode } = route.params; // Retrieve mode ('email' or 'mobile') from navigation params
    const [otp, setOtp] = useState(['', '', '', '']);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [timer, setTimer] = useState(15); // Initialize timer with 15 seconds
    const textInputs = useRef([]);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const isDarkTheme = theme === 'dark';
    const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
    
    useEffect(() => {
        let interval;
        if (timer > 0) {
            interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
        }
        return () => clearInterval(interval);
    }, [timer]);

    const handleOtpChange = (text, index) => {
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);
        if (text && index < 3) {
            textInputs.current[index + 1]?.focus();
        }
    };

    const handleSubmit = () => {
        const otpString = otp.join('');
        if (otpString.length === 4) {
            setIsSubmitting(true);

            setTimeout(() => {
                setIsSubmitting(false);
                Alert.alert('OTP Verified', 'The OTP has been verified successfully!', [
                    {
                        text: 'OK',
                        onPress: () => navigation.navigate('Creatpsw'),
                    },
                ]);
            }, 2000);
        } else {
            Alert.alert('Invalid OTP', 'Please enter the complete OTP.');
        }
    };

    const handleResendOtp = () => {
        Alert.alert('OTP Resent', `A new OTP has been sent to your ${mode === 'mobile' ? 'mobile number' : 'email'}.`);
        setTimer(15); // Reset the timer after resending OTP
    };

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: 'white',
                padding: 10,
                marginBottom: 20,
            }}>
                <Icon
                    name="chevron-left"
                    size={35}
                    color="black"
                    onPress={() => navigation.navigate('Forgotpsw')}
                />
                <Text style={{ fontSize: 19, color: 'black', fontWeight: 'bold', flex: 1 }}>
                    Login Using OTP
                </Text>
            </View>

            <Text style={{
                fontSize: 16,
                color: '#333',
                marginBottom: 20,
                textAlign: 'center',
                marginTop: 50,
            }}>
                Please check the OTP sent to your {mode === 'mobile' ? 'mobile number' : 'email'}.
            </Text>

            <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 20 }}>
                {otp.map((digit, index) => (
                    <TextInput
                        key={index}
                        ref={(ref) => (textInputs.current[index] = ref)}
                        style={{
                            borderWidth: 1,
                            borderColor: '#ddd',
                            fontSize: 20,
                            width: 60,
                            height: 60,
                            marginHorizontal: 5,
                            borderRadius: 5,
                            textAlign: 'center',
                        }}
                        keyboardType="number-pad"
                        maxLength={1}
                        onChangeText={(text) => handleOtpChange(text, index)}
                        value={digit}
                    />
                ))}
            </View>

            <TouchableOpacity
                style={{
                    backgroundColor: '#5CB338',
                    padding: 10,
                    borderRadius: 8,
                    alignItems: 'center',
                    marginBottom: 20,
                    width: 150,
                    alignSelf: 'center',
                }}
                onPress={handleSubmit}
                disabled={isSubmitting}
            >
                <Text style={{ color: 'white', fontSize: 16, fontWeight: 'bold' }}>
                    {isSubmitting ? 'Verifying...' : 'Verify OTP'}
                </Text>
            </TouchableOpacity>

            {timer > 0 ? (
                <Text style={{ textAlign: 'center', fontSize: 16, color: 'gray' }}>
                    Resend OTP in {timer} seconds
                </Text>
            ) : (
                <TouchableOpacity style={{ alignItems: 'center' }} onPress={handleResendOtp}>
                    <Text style={{ color: 'red', fontSize: 16, fontWeight: 'bold' }}>Resend OTP</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}
