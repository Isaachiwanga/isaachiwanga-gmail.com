// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import PlotDetails from './src/screens/PlotDetails';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Tanzanite Crater City Arusha' }} />
        <Stack.Screen name="PlotDetails" component={PlotDetails} options={{ title: 'Maelezo ya Kiwanja' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// HomeScreen.js
import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const plots = [
  { id: '1', number: 'Plot 39', size: '450 sqm', price: '6,750,000 Tsh', status: 'Available' },
  { id: '2', number: 'Plot 40', size: '500 sqm', price: '7,500,000 Tsh', status: 'Booked' },
  { id: '3', number: 'Plot 41', size: '600 sqm', price: '9,000,000 Tsh', status: 'Sold' },
];

export default function HomeScreen() {
  const navigation = useNavigation();

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.plotCard}
      onPress={() => navigation.navigate('PlotDetails', { plot: item })}
    >
      <Text style={styles.plotTitle}>{item.number}</Text>
      <Text>Ukubwa: {item.size}</Text>
      <Text>Bei: {item.price}</Text>
      <Text>Status: {item.status}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Viwanja Vilivyopo</Text>
      <FlatList
        data={plots}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  plotCard: {
    padding: 15,
    marginVertical: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
  },
  plotTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
});

// PlotDetails.js
import React from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';

export default function PlotDetails({ route }) {
  const { plot } = route.params;

  const handleBooking = () => {
    Alert.alert('Umehifadhi!', `Umehifadhi ${plot.number} kwa malipo ya awali.`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{plot.number}</Text>
      <Text>Ukubwa: {plot.size}</Text>
      <Text>Bei: {plot.price}</Text>
      <Text>Status: {plot.status}</Text>

      {plot.status === 'Available' && (
        <View style={styles.buttonContainer}>
          <Button title="Hifadhi Kiwanja" onPress={handleBooking} color="#006400" />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  buttonContainer: {
    marginTop: 30,
  },
});
