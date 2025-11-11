import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    ScrollView
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const refundMethods = [
    { id: 'paypal', name: 'Paypal', icon: require('../Images/paypal.png') },
    { id: 'gpay', name: 'Google Pay', icon: require('../Images/GPay.png') },
    { id: 'apple', name: 'Apple Pay', icon: require('../Images/applepay.png') },
    { id: 'card', name: '**** **** **** 4679', icon: require('../Images/mastercard.png') },
];

export default function CancelBookingScreen({ navigation }) {
    const [selectedMethod, setSelectedMethod] = useState('paypal');

    const paidAmount = 479.5;
    const refundAmount = paidAmount * 0.8;

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                <Icon name="chevron-left" size={28} color="black" />
                <Text style={styles.backText}>Cancel Hotel Booking</Text>
            </TouchableOpacity>
            <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
                {/* <Text style={styles.title}></Text> */}
                <Text style={styles.subtitle}>
                    Please select a payment refund method (only 80% will be refunded).
                </Text>

                {refundMethods.map((method) => (
                    <TouchableOpacity
                        key={method.id}
                        style={[
                            styles.methodContainer,
                            selectedMethod === method.id && styles.selectedMethod,
                        ]}
                        onPress={() => setSelectedMethod(method.id)}
                    >
                        <View style={styles.methodContent}>
                            <Image source={method.icon} style={styles.icon} />
                            <Text style={styles.methodText}>{method.name}</Text>
                        </View>
                        <View style={styles.radioCircle}>
                            {selectedMethod === method.id && <View style={styles.radioDot} />}
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {/* Refund Summary */}
            <View style={styles.summary}>
                <Text style={styles.paidText}>
                    <Text style={styles.strikeThrough}>Paid: ${paidAmount}</Text>
                    {'  '}
                    <Text style={styles.refundText}>Refund: ${refundAmount.toFixed(1)}</Text>
                </Text>
                <TouchableOpacity style={styles.confirmButton} onPress={()=>navigation.navigate("Main")}>
                    <Text style={styles.confirmButtonText}>Confirm Cancellation</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        padding: 20,
    },
    title: {
        color: 'Black',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {      
        color: 'black',
        fontSize: 14,
        marginBottom: 20,
        marginTop:10
    },
    methodContainer: {
        backgroundColor: 'gray',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderRadius: 10,
        padding: 16,
        marginBottom: 15,
    },
    selectedMethod: {
        borderColor: '#2ecc71',
        borderWidth: 1.5,
    },
    methodContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    methodText: {
        color: 'white',
        fontSize: 16,
        marginLeft: 12,
    },
    icon: {
        width: 24,
        height: 24,
        resizeMode: 'contain',
    },
    radioCircle: {
        height: 20,
        width: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#2ecc71',
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioDot: {
        height: 10,
        width: 10,
        borderRadius: 5,
        backgroundColor: '#2ecc71',
    },
    summary: {
        marginTop: 10,
    },
    paidText: {
        textAlign: 'center',
        marginBottom: 10,
        fontSize: 16,
    },
    strikeThrough: {
        color: 'black',
        textDecorationLine: 'line-through',
    },
    refundText: {
        fontWeight: 'bold',
        color: 'black',
    },
    confirmButton: {
        backgroundColor: '#2ecc71',
        paddingVertical: 14,
        borderRadius: 30,
        alignItems: 'center',
    },
    confirmButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    backBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        // marginVertical: 16,
    },
    backText: {
        color: 'black',
        fontSize: 18,
        marginLeft: 8,
        fontWeight: '600',
    },
});
