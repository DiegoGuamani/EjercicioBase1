import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Mi agenda
      </Text>

      <Text style={styles.subtitle}>
        ¡Hola, Juan! Bienvenido a tu agenda personal.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          Alert.alert(
            'Clases',
            'Aquí puedes consultar tus clases y horarios.'
          )
        }
      >
        <Text style={styles.buttonText}>Clases</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          Alert.alert(
            'Actividades',
            'Aquí puedes organizar tus actividades diarias.'
          )
        }
      >
        <Text style={styles.buttonText}>Actividades</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          Alert.alert(
            'Recordatorios',
            '¡No olvides tus tareas y actividades pendientes!'
          )
        }
      >
        <Text style={styles.buttonText}>Recordatorios</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EAF2F8',
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#174A7E',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 17,
    color: '#333',
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#2471A3',
    padding: 16,
    borderRadius: 10,
    width: '90%',
    marginVertical: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});