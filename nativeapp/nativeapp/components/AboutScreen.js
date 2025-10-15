import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const AboutScreen = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>WeatherNow</Text>
            <View style={styles.card}>
                <Text style={styles.subheading}>About WeatherNow</Text>
                <Text style={styles.text}>This app shows real-time weather using the OpenWeatherMap API.</Text>
                <Text style={styles.text}>Developed using React Native and Expo.</Text>
                <Text style={styles.text}>Created by student Sanie Adili</Text>
                 <Text style={styles.text}>@sa31606</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                <Text style={styles.backLink}>← Back to Home</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#66a6ff',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    heading: {
        fontSize: 36,
        fontWeight: 'bold',
        color: '#fff',
    },
    card: {
        backgroundColor: 'rgba(255,255,255,0.9)',
        borderRadius: 20,
        padding: 20,
        marginTop: 20,
        width: '100%',
        maxWidth: 400,
    },
    subheading: {
        fontSize: 24,
        fontWeight: '600',
        marginBottom: 10,
        color: '#333',
    },
    text: {
        fontSize: 16,
        color: '#555',
        marginBottom: 6,
    },
    backLink: {
        marginTop: 30,
        color: '#fff',
        fontSize: 18,
        textDecorationLine: 'underline',
    },
});

export default AboutScreen;
