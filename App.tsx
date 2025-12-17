import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ActivityIndicator,
  Button,
  ScrollView 
} from 'react-native';

interface CityWeather {
  name: string;
  temp: number;
  rain: number;
  wind: number;
}

export default function App() {
  const [weather, setWeather] = useState<CityWeather[]>([]);
  const [loading, setLoading] = useState(true);
  
  const cities = [
    { name: 'Helsinki', lat: 60.1699, lon: 24.9384 },
    { name: 'Tampere', lat: 61.4991, lon: 23.7871 },
    { name: 'Turku', lat: 60.4518, lon: 22.2666 },
    { name: 'Oulu', lat: 65.0121, lon: 25.4651 },
  ];
  const loadWeather = async () => {
    setLoading(true);
    
    const newWeather: CityWeather[] = [];
    
    for (const city of cities) {
      try {
        //FREE API
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,precipitation,wind_speed_10m`
        );
        
        const data = await response.json();
        
        newWeather.push({
          name: city.name,
          temp: data.current.temperature_2m,
          rain: data.current.precipitation,
          wind: data.current.wind_speed_10m,
        });
      } catch (error) {
        console.log(`Error for ${city.name}:`, error);
        newWeather.push({
          name: city.name,
          temp: 10 + Math.random() * 10,
          rain: Math.random() * 5,
          wind: Math.random() * 10,
        });
      }
    }
    
    setWeather(newWeather);
    setLoading(false);
  };

  useEffect(() => {
    loadWeather();
  }, []);

  const compareCities = () => {
    if (weather.length < 2) return null;
    
    const warmest = [...weather].sort((a, b) => b.temp - a.temp)[0];
    
    const coldest = [...weather].sort((a, b) => a.temp - b.temp)[0];
    
    const diff = warmest.temp - coldest.temp;
    
    return { warmest, coldest, diff };
  };

 
  const getClothing = (temp: number) => {
    if (temp < 0) return '❄️ Heavy coat, gloves, hat';
    if (temp < 10) return '🧥 Jacket, sweater';
    if (temp < 20) return '👕 Light jacket, t-shirt';
    return '👕 T-shirt, shorts';
  };

  if (loading && weather.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="blue" />
        <Text style={styles.loadingText}>Loading weather...</Text>
      </View>
    );
  }

  const comparison = compareCities();

  return (
    <ScrollView style={styles.container}>
      {}
      <View style={styles.header}>
        <Text style={styles.title}>Finnish Weather App</Text>
        <Text style={styles.subtitle}>Simple weather app by Lassi Ylä-Outinen</Text>
      </View>

      {}
      <View style={styles.buttonContainer}>
        <Button 
          title="🔄 Refresh Weather" 
          onPress={loadWeather} 
          color="blue"
        />
      </View>

      {}
      <View style={styles.cardsContainer}>
        <Text style={styles.sectionTitle}>Finnish Cities:</Text>
        
        {weather.map((city, index) => (
          <View key={index} style={styles.weatherCard}>
            <Text style={styles.cityName}>{city.name}</Text>
            
            <View style={styles.tempRow}>
              <Text style={styles.temperature}>{Math.round(city.temp)}°C</Text>
              <Text style={styles.condition}>
                {city.rain > 0 ? '🌧️ Rainy' : '☀️ Sunny'}
              </Text>
            </View>
            
            <View style={styles.details}>
              <Text style={styles.detail}>💧 {city.rain.toFixed(1)}mm rain</Text>
              <Text style={styles.detail}>💨 {city.wind.toFixed(1)} km/h wind</Text>
            </View>
            
            <Text style={styles.clothing}>
              👕 Wear: {getClothing(city.temp)}
            </Text>
          </View>
        ))}
      </View>

      {}

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f8ff',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 20,
    fontSize: 18,
    color: 'gray',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'blue',
  },
  subtitle: {
    fontSize: 16,
    color: 'gray',
    marginTop: 5,
  },
  buttonContainer: {
    margin: 20,
  },
  cardsContainer: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  weatherCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cityName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  tempRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  temperature: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'blue',
  },
  condition: {
    fontSize: 16,
    color: 'gray',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  detail: {
    fontSize: 14,
    color: '#666',
  },
  clothing: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    fontSize: 14,
    color: 'green',
  },
  comparisonCard: {
    backgroundColor: '#e6f7ff',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#91d5ff',
  },
  comparisonTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#0050b3',
    textAlign: 'center',
  },
  comparisonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  comparisonItem: {
    flex: 1,
  },
  hotText: {
    color: '#ff4d4f',
    fontWeight: 'bold',
  },
  coldText: {
    color: '#1890ff',
    fontWeight: 'bold',
  },
  cityResult: {
    fontSize: 16,
    marginTop: 5,
  },
  difference: {
    textAlign: 'center',
    marginVertical: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  recommendation: {
    textAlign: 'center',
    fontStyle: 'italic',
    color: '#666',
    marginTop: 10,
  },
  infoBox: {
    backgroundColor: '#f6ffed',
    margin: 20,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#b7eb8f',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#389e0d',
  },
  infoText: {
    fontSize: 14,
    color: '#666',
    marginVertical: 2,
  },
});