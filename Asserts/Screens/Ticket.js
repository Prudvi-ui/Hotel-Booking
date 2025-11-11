import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const TicketScreen = ({ navigation }) => {
  const ticketData = {
    hotel: 'Royale President Hotel',
    name: 'Daniel Austin',
    phone: '+1 111 467 378 399',
    checkIn: 'Dec 16, 2024',
    checkOut: 'Dec 20, 2024',
    guest: 3,
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
        <Icon name="chevron-left" size={28} color="black" />
        <Text style={styles.backText}>Ticket</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.hotelTitle}>{ticketData.hotel}</Text>

        <View style={styles.qrBox}>
          <QRCode value={JSON.stringify(ticketData)} size={200} />
        </View>

        <View style={styles.infoRow}>
          <View style={styles.column}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>{ticketData.name}</Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.label}>Phone Number</Text>
            <Text style={styles.value}>{ticketData.phone}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.column}>
            <Text style={styles.label}>Check In</Text>
            <Text style={styles.value}>{ticketData.checkIn}</Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.label}>Check Out</Text>
            <Text style={styles.value}>{ticketData.checkOut}</Text>
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.column}>
            <Text style={styles.label}>Hotel</Text>
            <Text style={styles.value}>{ticketData.hotel}</Text>
          </View>
          <View style={styles.column}>
            <Text style={styles.label}>Guest</Text>
            <Text style={styles.value}>{ticketData.guest}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.downloadButton} >
        <Text style={styles.downloadText}>Download Ticket</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 16,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  backText: {
    color: 'black',
    fontSize: 18,
    marginLeft: 8,
    fontWeight: '600',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  hotelTitle: {
    textAlign: 'center',
    fontSize: 20,
    color: 'black',
    fontWeight: '700',
    marginBottom: 16,
  },
  qrBox: {
    alignItems: 'center',
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  column: {
    width: '48%',
  },
  label: {
    color: 'black',
    fontSize: 13,
  },
  value: {
    color: 'black',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 4,
  },
  downloadButton: {
    backgroundColor: '#2ecc71',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
  },
  downloadText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TicketScreen;
