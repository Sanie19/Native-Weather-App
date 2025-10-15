import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const search_icon = require('../assets/search.png');
const clear_icon = require('../assets/clear.png');
const cloud_icon = require('../assets/cloud.png');
const drizzle_icon = require('../assets/drizzle.png');
const rain_icon = require('../assets/rain.png');
const wind_icon = require('../assets/wind.png');
const humidity_icon = require('../assets/humidity.png');
const snow_icon = require('../assets/snow.png');
const backgroundImage = require('../assets/back1.jpg');

const WeatherScreen = () => {
  const [weather, setWeather] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [city, setCity] = useState('');
  const navigation = useNavigation();

  const allIcons = {
    '01d': clear_icon,
    '01n': clear_icon,
    '02d': cloud_icon,
    '02n': cloud_icon,
    '03d': cloud_icon,
    '03n': cloud_icon,
    '04d': drizzle_icon,
    '04n': drizzle_icon,
    '09d': rain_icon,
    '09n': rain_icon,
    '10d': rain_icon,
    '10n': rain_icon,
    '13d': snow_icon,
    '13n': snow_icon,
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const search = async (cityName) => {
    if (!cityName) {
      alert('Please enter a city name');
      return;
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=fcd936ee23cb87acd1c0b3f4478e2671`;
      const response = await fetch(url);
      const data = await response.json();

      console.log('API Response:', data);

      if (data.cod !== 200) {
        alert(data.message || 'City not found');
        return;
      }

      const icon = allIcons[data.weather[0].icon] || clear_icon;

      setWeather({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
        sunrise: data.sys.sunrise,
        sunset: data.sys.sunset,
      });
    } catch (err) {
      console.error('Error fetching weather:', err);
      alert('Failed to fetch weather');
    }
  };

  useEffect(() => {
    search('Krani');
  }, []);

  const formatTime = (timestamp) =>
    new Date(timestamp * 1000).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

  const timeStr = currentTime.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  const dateStr = currentTime.toLocaleDateString([], {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.clock}>{timeStr}</Text>
          <Text style={styles.date}>{dateStr}</Text>

          <View style={styles.searchBox}>
            <TextInput
              style={styles.input}
              placeholder="Search city..."
              placeholderTextColor="#555"
              value={city}
              onChangeText={(text) => setCity(text)}
            />
            <TouchableOpacity
              style={styles.searchBtn}
              onPress={() => search(city)}
            >
              <Image source={search_icon} style={styles.searchIcon} />
            </TouchableOpacity>
          </View>

          {weather && (
            <>
              <Image source={weather.icon} style={styles.weatherIcon} />
              <Text style={styles.temp}>{weather.temperature}°C</Text>
              <Text style={styles.city}>{weather.location}</Text>

              <View style={styles.infoGrid}>
                <View style={styles.infoBox}>
                  <Image source={humidity_icon} style={styles.infoIcon} />
                  <Text style={styles.infoText}>{weather.humidity}%</Text>
                  <Text style={styles.label}>Humidity</Text>
                </View>
                <View style={styles.infoBox}>
                  <Image source={wind_icon} style={styles.infoIcon} />
                  <Text style={styles.infoText}>{weather.windSpeed} Km/h</Text>
                  <Text style={styles.label}>Wind</Text>
                </View>
                <View style={styles.infoBox}>
                  <Text style={styles.emoji}>🌅</Text>
                  <Text style={styles.infoText}>{formatTime(weather.sunrise)}</Text>
                  <Text style={styles.label}>Sunrise</Text>
                </View>
                <View style={styles.infoBox}>
                  <Text style={styles.emoji}>🌇</Text>
                  <Text style={styles.infoText}>{formatTime(weather.sunset)}</Text>
                  <Text style={styles.label}>Sunset</Text>
                </View>
              </View>
            </>
          )}

          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.backText}>← Back to Home</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 60,
    alignItems: 'center',
  },
  clock: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '600',
  },
  date: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 12,
  },
  searchBox: {
    flexDirection: 'row',
    backgroundColor: '#ebfffc',
    borderRadius: 30,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginVertical: 16,
    width: '100%',
    maxWidth: 400,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  searchBtn: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  searchIcon: {
    width: 20,
    height: 20,
  },
  weatherIcon: {
    width: 150,
    height: 150,
    resizeMode: 'contain',
    marginVertical: 16,
  },
  temp: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#fff',
  },
  city: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 16,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
    marginTop: 16,
  },
  infoBox: {
    alignItems: 'center',
    width: '40%',
    marginBottom: 20,
  },
  infoIcon: {
    width: 30,
    height: 30,
    marginBottom: 6,
  },
  infoText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  label: {
    fontSize: 12,
    color: '#ddd',
  },
  emoji: {
    fontSize: 30,
    marginBottom: 6,
  },
  backBtn: {
    marginTop: 30,
  },
  backText: {
    color: '#fff',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});

export default WeatherScreen;