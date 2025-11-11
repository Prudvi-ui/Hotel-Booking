import React, { useContext, useState } from 'react';
import {
    View,
    TouchableOpacity,
    Text,
    Image,
    ScrollView,
    Modal,
    FlatList,
    StyleSheet
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ThemeContext } from '../ThemeContext';
import { lightTheme, darkTheme } from '../thems';

export default function Gallery({ navigation }) {
    const { theme } = useContext(ThemeContext);
    const isDarkTheme = theme === 'dark';
    const currentTheme = isDarkTheme ? darkTheme : lightTheme;

    const [modalVisible, setModalVisible] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [showRemainingImages, setShowRemainingImages] = useState(false);

    const gallery = [
        { id: 1, image: require('../Images/h1.jpg') },
        { id: 2, image: require('../Images/h2.jpg') },
        { id: 3, image: require('../Images/h3.jpg') },
        { id: 4, image: require('../Images/h4.jpg') },
        { id: 5, image: require('../Images/h5.jpg') },
        { id: 6, image: require('../Images/h8.jpg') },
        { id: 7, image: require('../Images/h1.jpg') },
        { id: 8, image: require('../Images/h2.jpg') },
        { id: 9, image: require('../Images/h3.jpg') },
        { id: 10, image: require('../Images/h4.jpg') },
        { id: 11, image: require('../Images/h5.jpg') },
        { id: 12, image: require('../Images/h8.jpg') },
    ];

    const handleImagePress = (item) => {
        setSelectedImage(item);
        setModalVisible(true);
        setShowRemainingImages(false);
    };

    const galleryItem = ({ item }) => (
        <TouchableOpacity onPress={() => handleImagePress(item)}>
            <Image
                source={item.image}
                style={{ width: 110, height: 110, borderRadius: 15, margin: 5 }}
            />
        </TouchableOpacity>
    );

    return (
        <View style={{ flex: 1, backgroundColor: currentTheme.background, padding: 16 }}>
            {/* Header */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                <Icon
                    name="chevron-left"
                    size={35}
                    color={currentTheme.text}
                    onPress={() => navigation.goBack()}
                />
                <Text style={{ fontSize: 19, fontWeight: 'bold', flex: 1, color: currentTheme.text }}>
                    Gallery Hotel Photos
                </Text>
            </View>

            {/* Grid */}
            <View style={{ alignItems: 'center' }}>
                <FlatList
                    data={gallery}
                    renderItem={galleryItem}
                    numColumns={3}
                    keyExtractor={(item) => item.id.toString()}
                />
            </View>

            {/* Modal View */}
            <Modal visible={modalVisible} transparent={true} animationType="fade">
                <View style={styles.modalContainer}>
                    <View style={styles.modalContent}>
                        <TouchableOpacity
                            onPress={() => setModalVisible(false)}
                            style={styles.closeButton}
                        >
                            <Icon name="close" size={30} color="white" />
                        </TouchableOpacity>

                        <Image source={selectedImage?.image} style={styles.fullImage} />

                        {/* ✅ Right-side icon to toggle remaining images */}
                        <TouchableOpacity
                            onPress={() => setShowRemainingImages(!showRemainingImages)}
                            style={styles.expandButton}
                        >
                            <Icon name="chevron-right" size={28} color="white" />
                        </TouchableOpacity>

                        {showRemainingImages && (
                            <ScrollView horizontal style={styles.remainingImagesScroll}>
                                {gallery
                                    .filter((item) => item.id !== selectedImage?.id)
                                    .map((item) => (
                                        <TouchableOpacity key={item.id} onPress={() => setSelectedImage(item)}>
                                            <Image
                                                source={item.image}
                                                style={{ width: 80, height: 80, margin: 5, borderRadius: 10 }}
                                            />
                                        </TouchableOpacity>
                                    ))}
                            </ScrollView>
                        )}
                    </View>
                </View>
            </Modal>

        </View>
    );
}

// Styles
const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.8)',
        justifyContent: 'center',
        alignItems: 'center'
    },
    modalContent: {
        width: '90%',
        alignItems: 'center'
    },
    closeButton: {
        alignSelf: 'flex-end',
        marginBottom: 10
    },
    expandButton: {
        position: 'absolute',
        right: 10, // ✅ changed from `left: 10` to `right: 10`
        top: '45%',
        backgroundColor: 'rgba(0,0,0,0.5)',
        padding: 6,
        borderRadius: 25,
    },
    fullImage: {
        width: '100%',
        height: 300,
        borderRadius: 10,
        resizeMode: 'cover'
    },
    remainingImagesScroll: {
        marginTop: 20,
        maxHeight: 90
    }
});
