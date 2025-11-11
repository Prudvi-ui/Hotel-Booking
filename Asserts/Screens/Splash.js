
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, Image, Animated, Text,ImageBackground } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Demosplash = ({ navigation }) => {
    const scaleValue = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const checkLoginStatus = async () => {
            const login = await AsyncStorage.getItem('RELOGIN');
            const parsedLogin = login ? JSON.parse(login) : null;


            Animated.timing(scaleValue, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }).start();


            setTimeout(() => {
                if (parsedLogin) {
                    navigation.navigate('Main');
                } else {
                    navigation.navigate('Login1');
                }
            }, 2000);
        };

        checkLoginStatus();
    }, [navigation]);

    return (
        // <ImageBackground source={require('../Image/travel2.png')} resizeMode="cover" style={{ flex: 1 }}>

        <View style={styles.container}>

                <Animated.View
                    style={[
                        styles.logoContainer,
                        {
                            transform: [{ scale: scaleValue }],
                        },
                    ]}>
                    {/* <View style={{alignItems:'center'}}>
              <Text style={{ fontWeight: 'bold', fontSize: 30 ,color:'black'}}> Welcome to </Text>
              <Text style={{ fontWeight: 'bold', fontSize: 30 ,color:'yellow'}}> Ride With Maberu </Text>
              </View> */}

                    <Image source={require('../Images/Splashlogo.png')} resizeMode='contain' style={{}}></Image>
                </Animated.View>
                <Text style={styles.poweredBy}>POWERED BY</Text>
                <Text style={styles.company}>MABERU CREATIONS PVT LTD</Text>
        </View>
        // </ImageBackground>

    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoContainer: {
        width: '90%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: "#33ccff",
    },
    logo: {
        width: 350,
        height: 350,
        borderRadius: 250,
    },
    poweredBy: {
        alignSelf: 'center',
        fontSize: 12,
        color: 'black',
        fontWeight: 'bold',
        marginTop: -80,
    },
    company: {
        alignSelf: 'center',
        fontSize: 12,
        color: 'black',
        fontWeight: 'bold',
    },
});

export default Demosplash;