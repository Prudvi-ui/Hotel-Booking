
import { View, Text, Image, Alert, TouchableOpacity, ImageBackground } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ActivityIndicator, TextInput } from 'react-native-paper';


export default function Login1({ navigation }) {
    const [emailorphoneNumber, setemailorphoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [visible, setVisible] = useState(false);

    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const validatePassword = (password) => /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);
    const validatePhoneNumber = (phoneNumber) => /^[0-9]{10}$/.test(phoneNumber);

    const handleLogin = () => {
        // if (!emailorphoneNumber || !password) {
        //     Alert.alert('Error', 'Please fill in all the fields');
        //     return;
        // }
        // if (!validateEmail(emailorphoneNumber) && !validatePhoneNumber(emailorphoneNumber)) {
        //     Alert.alert('Error', 'Please enter a valid email or phone number');
        //     return;
        // }
        // if (!validatePassword(password)) {
        //     Alert.alert('Invalid password', 'Please enter at least one symbol');
        //     return;
        // }
        // Alert.alert('Success', 'Login successful');
        navigation.navigate('Main');
    };

    const pressVisible = () => {
        setVisible(!visible);
    };

    return (
        <View style={{ flex: 1,backgroundColor:'seagreen' }}>
            <ImageBackground source={require('../Images/h9.jpg')}  style={{ flex: 1, }}  imageStyle={{ opacity: 0.7 }}>

                {/* <Icon name='arrow-left' size={30} color={'white'} style={{marginTop:10,marginLeft:10 }} onPress={()=>navigation.navigate('Signup')}></Icon> */}

                <View style={{ flex: 1, justifyContent: 'center' }}>
                    {/* <Text style={{ color: 'white', fontSize: 30, fontWeight: 'bold', alignSelf: 'center', marginTop: -30 }}>
                        Maberu Travels
                    </Text> */}
                    <Image source={require('../Images/logo.png')} resizeMode="cover" style={{alignSelf:'center',width:200,height:200,marginTop:90,}}/>


                    {/* <Text style={{ color: 'black', fontSize: 20, fontWeight: 'bold', alignSelf: 'center', marginBottom: 10,marginTop:-20 }}>
                        Login
                    </Text> */}

                    <View style={{ width: '90%', justifyContent: 'center', alignSelf: 'center' }}>
                        <TextInput
                            placeholder='Email / Mobile Number'
                            left={<TextInput.Icon icon="email-box" color={'black'} />}
                            value={emailorphoneNumber}
                            onChangeText={setemailorphoneNumber}
                            placeholderTextColor={'black'}
                            mode='outlined'
                            outlineStyle={{ borderRadius: 30, borderColor: 'white' }}
                        />
                        <TextInput
                            placeholder='Password'
                            left={<TextInput.Icon icon="lock" color={'black'} />}
                            value={password}
                            onChangeText={setPassword}
                            placeholderTextColor={'black'}
                            mode='outlined'
                            outlineStyle={{ borderRadius: 30, borderColor: 'white' }}
                            secureTextEntry={!visible}
                            style={{ marginTop: 10 }}
                            right={<TextInput.Icon color='black' icon={visible ? "eye-off-outline" : "eye-outline"} onPress={pressVisible} />}
                        />
                    </View>
                    <TouchableOpacity onPress={()=>navigation.navigate('Forgotpsw')}>
                        <Text style={{ alignSelf: 'flex-end', marginRight: 35, marginTop: 20, color: 'white',fontWeight:'bold' }}>
                            Forgot password
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={{ backgroundColor: 'white',  alignItems: 'center', marginTop: 20, alignSelf: 'center', borderRadius: 20 }}
                        onPress={handleLogin}
                    >
                        <Text style={{ color: 'black', padding: 10, textAlign: 'center', fontSize: 18, fontWeight: 'bold' ,backgroundColor:'white',paddingHorizontal:45,borderRadius:7}}>
                            Login
                        </Text>
                    </TouchableOpacity>

                    <View style={{ flexDirection: 'row', alignSelf: 'center', marginTop: 30, alignItems: 'center' }}>
                        <Text style={{ marginRight: 10, color: 'white' }}>
                            You don't have an account?
                        </Text>
                        <TouchableOpacity>
                            <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }} onPress={() => navigation.navigate('Signup')}>
                                Signup
                            </Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={{ color: 'white', fontSize: 18, textAlign: 'center', marginTop: 20, fontWeight: 'bold' }}>Social Login</Text>

                    <View style={{ flexDirection: 'row', gap: 10, alignSelf: 'center', marginTop: 20 }}>
                        <TouchableOpacity>
                            <Image source={require('../Images/google.png')} resizeMode='contain' style={{ width: 40, height: 40, borderRadius: 20 }}></Image>
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Image source={require('../Images/fb.png')} resizeMode='contain' style={{ width: 40, height: 40, borderRadius: 20 }}></Image>
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Image source={require('../Images/insta.jpg')} resizeMode='contain' style={{ width: 40, height: 40, borderRadius: 20 }}></Image>
                        </TouchableOpacity>
                    </View>
                </View>
                </ImageBackground>
        </View>

    );
}



// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   Image,
//   TouchableOpacity,
//   Animated,
//   Alert,
// } from 'react-native';
// import { TextInput } from 'react-native-paper';

// export default function Login2({ navigation }) {
//   const [emailOrPhoneNumber, setEmailOrPhoneNumber] = useState('');
//   const [password, setPassword] = useState('');
//   const [visible, setVisible] = useState(false);

//   // Animation Value
//   const inputTranslation = new Animated.Value(-500); // Start off-screen to the left

//   useEffect(() => {
//     // Animate the input fields to the center
//     Animated.timing(inputTranslation, {
//       toValue: 0, // Move to the center
//       duration: 1000, // Animation duration (1 second)
//       useNativeDriver: true,
//     }).start();
//   }, []);

//   const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//   const validatePassword = (password) =>
//     /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);
//   const validatePhoneNumber = (phoneNumber) => /^[0-9]{10}$/.test(phoneNumber);

//   const handleLogin = () => {
//     if (!emailOrPhoneNumber || !password) {
//       Alert.alert('Error', 'Please fill in all the fields');
//       return;
//     }
//     if (!validateEmail(emailOrPhoneNumber) && !validatePhoneNumber(emailOrPhoneNumber)) {
//       Alert.alert('Error', 'Please enter a valid email or phone number');
//       return;
//     }
//     if (!validatePassword(password)) {
//       Alert.alert(
//         'Invalid password',
//         'Password must contain at least 8 characters, including one letter, one number, and one special character'
//       );
//       return;
//     }
//     Alert.alert('Success', 'Login successful');
//     navigation.navigate('Home');
//   };

//   const togglePasswordVisibility = () => {
//     setVisible(!visible);
//   };

//   return (
//     <View style={{ flex: 1, backgroundColor: 'white', justifyContent: 'center' }}>
//       <Image
//         source={require('../Images/logo.png')}
//         resizeMode="cover"
//         style={{ width: '100%', height: 300, alignSelf: 'center' }}
//       />

//       <Text
//         style={{
//           color: 'black',
//           fontSize: 24,
//           fontWeight: 'bold',
//           textAlign: 'center',
//           paddingTop: 20,
//         }}
//       >
//         Welcome to Maberu Ride 
//       </Text>

//       <View style={{ justifyContent: 'center', flex: 1 }}>
//         <Animated.View
//           style={{
//             transform: [{ translateX: inputTranslation }],
//             paddingHorizontal: 20,
//           }}
//         >
//           <TextInput
//             placeholder="Enter your email or mobile number"
//             left={<TextInput.Icon icon="email-box" color="black" />}
//             value={emailOrPhoneNumber}
//             onChangeText={setEmailOrPhoneNumber}
//             placeholderTextColor="black"
//             mode="outlined"
//             outlineStyle={{ borderRadius: 30, borderColor: 'black' }}
//             style={{ marginBottom: 15 }}
//           />
//           <TextInput
//             placeholder="Enter your password"
//             left={<TextInput.Icon icon="lock" color="black" />}
//             value={password}
//             onChangeText={setPassword}
//             placeholderTextColor="black"
//             mode="outlined"
//             outlineStyle={{ borderRadius: 30, borderColor: 'black' }}
//             secureTextEntry={!visible}
//             right={
//               <TextInput.Icon
//                 color="black"
//                 icon={visible ? 'eye-off-outline' : 'eye-outline'}
//                 onPress={togglePasswordVisibility}
//               />
//             }
//           />
//         </Animated.View>

//         <TouchableOpacity>
//           <Text
//             style={{
//               alignSelf: 'flex-end',
//               marginTop: 10,
//               color: 'blue',
//               textDecorationLine: 'underline',
//               paddingHorizontal: 20,
//             }}
//           >
//             Forgot password?
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={{
//             backgroundColor: 'orangered',
//             borderRadius: 30,
//             paddingVertical: 12,
//             alignSelf: 'center',
//             marginTop: 20,
//             width: 120,
//           }}
//           onPress={handleLogin}
//         >
//           <Text
//             style={{
//               color: 'white',
//               fontSize: 18,
//               fontWeight: 'bold',
//               textAlign: 'center',
//             }}
//           >
//             Login
//           </Text>
//         </TouchableOpacity>

//         <View
//           style={{
//             flexDirection: 'row',
//             justifyContent: 'center',
//             marginTop: 20,
//           }}
//         >
//           <Text style={{ color: 'black', fontSize: 16 }}>
//             Don't have an account?{' '}
//           </Text>
//           <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
//             <Text
//               style={{ color: 'blue', fontSize: 16, fontWeight: 'bold' }}
//             >
//               Signup
//             </Text>
//           </TouchableOpacity>
//         </View>

//         <Text
//           style={{
//             color: 'black',
//             fontSize: 18,
//             textAlign: 'center',
//             marginTop: 30,
//             fontWeight: 'bold',
//           }}
//         >
//           Or Login with
//         </Text>
//         <View
//           style={{
//             flexDirection: 'row',
//             justifyContent: 'center',
//             marginTop: 20,
//             gap: 20,
//           }}
//         >
//           <TouchableOpacity>
//             <Image
//               source={require('../Images/google.png')}
//               resizeMode="contain"
//               style={{ width: 40, height: 40 }}
//             />
//           </TouchableOpacity>
//           <TouchableOpacity>
//             <Image
//               source={require('../Images/facebook.png')}
//               resizeMode="contain"
//               style={{ width: 40, height: 40 }}
//             />
//           </TouchableOpacity>
//           <TouchableOpacity>
//             <Image
//               source={require('../Images/insta.jpg')}
//               resizeMode="contain"
//               style={{ width: 40, height: 40 }}
//             />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );
// }
