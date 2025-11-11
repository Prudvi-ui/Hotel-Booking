// import React, { useState } from 'react';
// import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, ScrollView } from 'react-native';

// const TABS = ['Ongoing', 'Completed', 'Canceled'];

// const bookings = {
//     Ongoing: [
//         {
//             id: '1',
//             name: 'Royale President Hotel',
//             location: 'Paris, France',
//             image: require('../Images/h3.jpg'),
//             status: 'Paid',
//         },
//         {
//             id: '2',
//             name: 'Monte-Carlo Hotel',
//             location: 'Rome, Italia',
//             image: require('../Images/h4.jpg'),
//             status: 'Paid',
//         },
//         {
//             id: '3',
//             name: 'Lagonissi Royal Villa',
//             location: 'London, United Kingdom',
//             image: require('../Images/h5.jpg'),
//             status: 'Paid',
//         },
//     ],
//     Completed: [],
//     Canceled: [],
// };

// export default function BookingScreen({ navigation }) {
//     const [activeTab, setActiveTab] = useState('Ongoing');

//     const renderCard = ({ item }) => (
//         <View style={styles.card}>
//             <View style={{ flexDirection: 'row', gap: 10, padding: 10, borderBottomWidth: 1 }}>
//                 <Image source={item.image} style={styles.image} />
//                 <View >
//                     <Text style={styles.name}>{item.name}</Text>
//                     <Text style={styles.location}>{item.location}</Text>
//                     <Text style={styles.paid}>Paid</Text>
//                     <View style={styles.buttonRow}>
//                     </View>
//                 </View>
//             </View>
//             <View style={{ flexDirection: 'row',margin:10,justifyContent:'space-between',alignItems:'center'}}>
//                 <TouchableOpacity style={styles.cancelBtn}>
//                     <Text style={styles.cancelText}>Cancel Booking</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity style={styles.viewBtn} onPress={() => navigation.navigate("TicketScreen")}>
//                     <Text style={styles.viewText}>View Ticket</Text>
//                 </TouchableOpacity>
//             </View>
//         </View >
//     );

//     return (
//         <View style={styles.container}>
//             <View style={{ alignItems: 'center', alignContent: 'center', alignSelf: 'center', justifyContent: 'center', marginBottom: 10 }}>
//                 <Text style={{ fontSize: 18, fontWeight: 'bold' }}>My Bookings</Text>
//             </View>
//             <ScrollView>
//                 <View style={styles.tabRow}>
//                     {TABS.map(tab => (
//                         <TouchableOpacity
//                             key={tab}
//                             onPress={() => setActiveTab(tab)}
//                             style={[
//                                 styles.tab,
//                                 activeTab === tab && styles.activeTab,
//                             ]}>
//                             <Text
//                                 style={[
//                                     styles.tabText,
//                                     activeTab === tab && styles.activeTabText,
//                                 ]}>
//                                 {tab}
//                             </Text>
//                         </TouchableOpacity>
//                     ))}
//                 </View>

//                 <FlatList
//                     data={bookings[activeTab]}
//                     keyExtractor={item => item.id}
//                     renderItem={renderCard}
//                     ListEmptyComponent={<Text style={styles.empty}>No {activeTab} bookings</Text>}
//                     contentContainerStyle={{ paddingBottom: 100 }}
//                 />
//             </ScrollView>
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: { flex: 1, backgroundColor: 'white', padding: 16 },
//     // header: {  marginBottom: 12},
//     tabRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
//     tab: {
//         paddingVertical: 8,
//         paddingHorizontal: 20,
//         borderRadius: 20,
//         borderWidth: 1,
//         borderColor: '#2ecc71',
//     },
//     activeTab: {
//         backgroundColor: '#2ecc71',
//     },
//     tabText: {
//         color: '#2ecc71',
//         fontWeight: 'bold',
//     },
//     activeTabText: {
//         color: '#000',
//     },
//     card: {
//         backgroundColor: 'white',
//         borderRadius: 16,
//         marginBottom: 16,
//         overflow: 'hidden',
//         borderWidth: 0.3,
//         borderColor: 'gray',
//         height: 180
//     },
//     image: {
//         height: 90,
//         width: 90,
//         borderRadius: 10
//     },
//     details: {
//         padding: 12,
//     },
//     name: {
//         fontSize: 18,
//         fontWeight: 'bold',
//         color: 'black',
//     },
//     location: {
//         fontSize: 14,
//         color: 'black',
//         marginVertical: 4,
//     },
//     paid: {
//         backgroundColor: 'gray',
//         color: '#2ecc71',
//         paddingHorizontal: 8,
//         paddingVertical: 4,
//         borderRadius: 4,
//         alignSelf: 'flex-start',
//         fontWeight: 'bold',
//     },
//     buttonRow: {
//         flexDirection: 'row',
//         marginTop: 12,
//         justifyContent: 'space-between',
//     },
//     cancelBtn: {
//         borderColor: '#2ecc71',
//         borderWidth: 1,
//         borderRadius: 20,
//         paddingVertical: 6,
//         paddingHorizontal: 16,
//     },
//     cancelText: {
//         color: '#2ecc71',
//         fontWeight: '600',
//     },
//     viewBtn: {
//         backgroundColor: '#2ecc71',
//         borderRadius: 20,
//         paddingVertical: 6,
//         paddingHorizontal: 16,
//     },
//     viewText: {
//         color: '#000',
//         fontWeight: '600',
//     },
//     empty: {
//         color: '#999',
//         textAlign: 'center',
//         marginTop: 20,
//     },
// });


import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, ScrollView, Modal } from 'react-native';

const TABS = ['Ongoing', 'Completed', 'Canceled'];

const bookings = {
    Ongoing: [
        {
            id: '1',
            name: 'Royale President Hotel',
            location: 'Paris, France',
            image: require('../Images/h3.jpg'),
            status: 'Paid',
        },
        {
            id: '2',
            name: 'Monte-Carlo Hotel',
            location: 'Rome, Italia',
            image: require('../Images/h4.jpg'),
            status: 'Paid',
        },
        {
            id: '3',
            name: 'Lagonissi Royal Villa',
            location: 'London, United Kingdom',
            image: require('../Images/h5.jpg'),
            status: 'Paid',
        },
    ],
    Completed: [],
    Canceled: [],
};

export default function BookingScreen({ navigation }) {
    const [activeTab, setActiveTab] = useState('Ongoing');
    const [isModalVisible, setModalVisible] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);

    const openModal = (booking) => {
        setSelectedBooking(booking);
        setModalVisible(true);
    };

    const closeModal = () => {
        setModalVisible(false);
        setSelectedBooking(null);
    };

    const confirmCancellation = () => {
        // Handle cancellation logic here
        navigation.navigate("Payment")
        closeModal();
    };

    const renderCard = ({ item }) => (
        <View style={styles.card}>
            <View style={{ flexDirection: 'row', gap: 10, padding: 10, borderBottomWidth: 0.6,borderColor:'gray' }}>
                <Image source={item.image} style={styles.image} />
                <View>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.location}>{item.location}</Text>
                    <Text style={styles.paid}>Paid</Text>
                </View>
            </View>
            <View style={{ flexDirection: 'row', margin: 10, justifyContent: 'space-between', alignItems: 'center' }}>
                <TouchableOpacity style={styles.cancelBtn} onPress={() => openModal(item)}>
                    <Text style={styles.cancelText}>Cancel Booking</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.viewBtn} onPress={() => navigation.navigate("TicketScreen")}>
                    <Text style={styles.viewText}>View Ticket</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={{ alignItems: 'center', marginBottom: 10, }}>
                <Text style={{ fontSize: 25, fontWeight: 'bold',marginBottom:10 }}>My Bookings</Text>
            </View>
            <ScrollView>
                <View style={styles.tabRow}>
                    {TABS.map(tab => (
                        <TouchableOpacity
                            key={tab}
                            onPress={() => setActiveTab(tab)}
                            style={[styles.tab, activeTab === tab && styles.activeTab]}>
                            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
                                {tab}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <FlatList
                    data={bookings[activeTab]}
                    keyExtractor={item => item.id}
                    renderItem={renderCard}
                    ListEmptyComponent={<Text style={styles.empty}>No {activeTab} bookings</Text>}
                    contentContainerStyle={{ paddingBottom: 100 }}
                />
            </ScrollView>

            {/* Cancel Modal */}
            <Modal
                visible={isModalVisible}
                transparent
                animationType="slide"
                onRequestClose={closeModal}
            >
                <View style={styles.modalContainer}>

                    <View style={styles.modalContent}>
                        <View style={{ alignItems: 'center', alignSelf: 'center', marginTop: 10, borderBottomWidth: 1, borderColor: "gray", bottom: 10, width: '100%' }}>
                            <Text style={styles.modalTitle}>Cancel Booking</Text>
                        </View>
                        <Text style={styles.modalText}>
                            Are you sure you want to cancel your hotel booking?
                        </Text>
                        <Text style={styles.modalSubText}>
                            Only 80% of the money you can refund from your payment according to our policy
                        </Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity style={styles.cancelModalBtn} onPress={closeModal}>
                                <Text style={{ color: 'white' }}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.confirmModalBtn} onPress={confirmCancellation}>
                                <Text style={{ color: 'white' }}>Yes, Continue</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'white', padding: 16 },
    tabRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
    tab: {
        paddingVertical: 8,
        paddingHorizontal: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#2ecc71',
    },
    activeTab: {
        backgroundColor: '#2ecc71',
    },
    tabText: {
        color: '#2ecc71',
        fontWeight: 'bold',
    },
    activeTabText: {
        color: '#000',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 16,
        marginBottom: 16,
        overflow: 'hidden',
        borderWidth: 0.7,
        borderColor: 'gray',
        height: 180
    },
    image: {
        height: 90,
        width: 90,
        borderRadius: 10
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'black',
    },
    location: {
        fontSize: 14,
        color: 'black',
        marginVertical: 4,
    },
    paid: {
        backgroundColor: 'gray',
        color: '#2ecc71',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
        alignSelf: 'flex-start',
        fontWeight: 'bold',
    },
    cancelBtn: {
        borderColor: '#2ecc71',
        borderWidth: 1,
        borderRadius: 20,
        paddingVertical: 6,
        paddingHorizontal: 16,
    },
    cancelText: {
        color: '#2ecc71',
        fontWeight: '600',
    },
    viewBtn: {
        backgroundColor: '#2ecc71',
        borderRadius: 20,
        paddingVertical: 6,
        paddingHorizontal: 16,
    },
    viewText: {
        color: '#000',
        fontWeight: '600',
    },
    empty: {
        color: '#999',
        textAlign: 'center',
        marginTop: 20,
    },
    modalContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContent: {
        backgroundColor: 'white',
        padding: 15,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        height: 300,
    },
    modalTitle: {
        fontSize: 25,
        fontWeight: 'bold',
        color: 'red',
        marginBottom: 10,
    },
    modalText: {
        fontSize: 18,
        color: 'black',
        marginBottom: 8,
    },
    modalSubText: {
        fontSize: 13,
        color: 'gray',
        marginBottom: 20,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10, // Optional: adds spacing between buttons (React Native 0.71+)
    },
    cancelModalBtn: {
        backgroundColor: '#333',
        paddingVertical: 12,
        borderRadius: 10,
        flex: 1,
        alignItems: 'center',
    },
    confirmModalBtn: {
        backgroundColor: '#2ecc71',
        paddingVertical: 12,
        borderRadius: 10,
        flex: 1,
        alignItems: 'center',
    },
});
