import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ImageBackground,
    TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons, AntDesign } from '@expo/vector-icons';

const backgroundImage = require('../assets/background.png');

const HomeScreen = () => {
    const navigation = useNavigation();

    return (
        <ImageBackground source={backgroundImage} style={styles.background}>
            <View style={styles.card}>
                <Text style={styles.title}>Welcome to WeatherNow</Text>
                <Text style={styles.subtitle}>
                    Get accurate, real-time weather data for any city in the world.
                </Text>

                <View style={styles.buttons}>
                    <TouchableOpacity
                        style={styles.weatherBtn}
                        onPress={() => navigation.navigate('Weather')}
                    >
                        <MaterialCommunityIcons
                            name="weather-sunny"
                            size={24}
                            color="white"
                        />
                        <Text style={styles.btnText}>Check Weather</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.aboutBtn}
                        onPress={() => navigation.navigate('About')}
                    >
                        <AntDesign name="infocirlceo" size={22} color="black" />
                        <Text style={styles.btnTextDark}>About</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    background: {
        flex: 1,
        resizeMode: 'cover',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    card: {
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderRadius: 30,
        padding: 24,
        width: '100%',
        maxWidth: 500,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 5 },
        shadowRadius: 15,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#111',
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#555',
        textAlign: 'center',
        marginBottom: 20,
    },
    buttons: {
        width: '100%',
        gap: 10,
    },
    weatherBtn: {
        backgroundColor: '#2563EB',
        paddingVertical: 12,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row', 
        gap: 8,
        marginBottom: 12,
    },
    aboutBtn: {
        backgroundColor: '#e5e7eb',
        paddingVertical: 12,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row', 
        gap: 8, 
    },
    btnText: {
        fontSize: 16,
        color: '#fff',
        fontWeight: 'bold',
        marginLeft: 8,
    },
    btnTextDark: {
        fontSize: 16,
        color: '#000',
        fontWeight: 'bold',
        marginLeft: 8,
    },
});

export default HomeScreen;
