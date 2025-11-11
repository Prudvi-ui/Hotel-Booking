
import React from 'react';
import { View, Text, ImageBackground, TouchableOpacity, Image } from 'react-native';

export default function Example({ navigation }) {
    return (
        <View style={{ flex: 1,backgroundColor:'white', }}>
            <ImageBackground source={require('../Images/h8.jpg')}   style={{ flex: 1 }}  imageStyle={{ }}>
            <Image source={require('../Images/logo.png')} resizeMode="cover" style={{alignSelf:'center',width:200,height:200,marginTop:30,}}/>
               

                <View style={{ position: 'absolute', bottom: 20, width: '100%' }}>
                         <Text style={{ color: 'white', fontSize: 24, textAlign: 'center',fontWeight:'bold',marginBottom:40 }} >Welcome</Text>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: 20, }}>
                        <TouchableOpacity onPress={()=>navigation.navigate('Login2')}
                            style={{ paddingVertical: 10, paddingHorizontal: 30, borderRadius: 5, borderWidth: 1, borderColor: '#5CB338',backgroundColor:'#5CB338' }}>
                            <Text style={{ color: 'white', fontSize: 18,fontWeight:'bold' }}>Sign in</Text>
                        </TouchableOpacity>
                        <TouchableOpacity  onPress={()=>navigation.navigate('Signup')}
                            style={{ paddingVertical: 10, paddingHorizontal: 30, borderRadius: 5, borderWidth: 1, borderColor: '#5CB338',backgroundColor:'#5CB338' }}>
                            <Text style={{ color: 'white', fontSize: 18,fontWeight:'bold' }}>Sign up</Text>
                        </TouchableOpacity>
                    </View>
                    <Text style={{ color: 'white', fontSize: 18, textAlign: 'center', marginTop: 20,fontWeight:'bold' }}>Social Login</Text>
                    <View style={{flexDirection:'row',gap:10,alignSelf:'center',marginTop:20,marginBottom:40}}>
                        <TouchableOpacity>
                            <Image source={require('../Images/google.png')} resizeMode='contain' style={{ width: 40, height: 40, borderRadius: 20 ,}}></Image>
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Image source={require('../Images/facebook.png')} resizeMode='contain' style={{ width: 40, height: 40, borderRadius: 20 }}></Image>
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Image source={require('../Images/insta.jpg')} resizeMode='contain' style={{ width: 40, height: 40, borderRadius: 20 }}></Image>
                        </TouchableOpacity>
                    </View>
                    <View>

                    </View>
                </View>

                </ImageBackground>
        </View>
    );
}
