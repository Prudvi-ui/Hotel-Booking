import React,{useContext} from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { ThemeContext } from '../ThemeContext'; // 🔁 adjust the path if needed
import { lightTheme, darkTheme } from '../thems'
const notifications = [
  { id: '1', date: 'Today', title: 'Payment Successful!', description: 'Laluna Hotel booking was successful', icon: 'check-circle', color: 'green' },
  { id: '2', date: 'Today', title: 'E-Wallet Connected', description: 'E-Wallet has been connected to BookNest', icon: 'account-balance-wallet', color: 'blue' },
  { id: '3', date: 'Yesterday', title: 'Hotel Booking Canceled', description: 'You have canceled your hotel booking', icon: 'cancel', color: 'red' },
  { id: '4', date: 'Yesterday', title: '2-step Verification Successful', description: 'Account verification complete', icon: 'lock', color: 'blue' },
  { id: '5', date: 'jan 09, 2025', title: 'Verification Successful', description: 'Account verification complete', icon: 'verified', color: 'green' },
];

const Notifications = ({ navigation }) => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isDarkTheme = theme === 'dark';
  const currentTheme = theme === 'dark' ? darkTheme : lightTheme;
  
  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Icon name={item.icon} size={30} color={item.color} style={styles.icon} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );

  const renderSectionHeader = (section) => (
    <Text style={styles.sectionHeader}>{section}</Text>
  );

  // Group notifications by date
  const groupedNotifications = notifications.reduce((acc, notif) => {
    acc[notif.date] = [...(acc[notif.date] || []), notif];
    return acc;
  }, {});

  const sections = Object.keys(groupedNotifications);

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      {/* Header */}
      <View style={styles.header}>



        
        <Icon
          name="chevron-left"
          size={35}
          color="black"
          onPress={() => navigation.goBack()}
        />
        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      {/* Notification List */}
      <FlatList
        data={sections}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <>
            {renderSectionHeader(item)}
            <FlatList
              data={groupedNotifications[item]}
              keyExtractor={(notif) => notif.id}
              renderItem={renderItem}
            />
          </>
        )}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 19,
    color: 'black',
    fontWeight: 'bold',
    flex: 1,
    marginLeft: 10,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
    marginLeft: 10,
    color: 'gray',
  },
  listContainer: {
    paddingHorizontal: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 1,
  },
  icon: {
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
  },
  description: {
    fontSize: 14,
    color: 'gray',
    marginTop: 5,
  },
});

export default Notifications;
