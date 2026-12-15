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
        Mi Institución Educativa
      </Text>

      <Text style={styles.subtitle}>
        ¡Bienvenido a nuestra institución educativa!
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          Alert.alert(
            'Oferta académica',
            'Ofrecemos diferentes programas educativos para tu formación.'
          )
        }
      >
        <Text style={styles.buttonText}>Oferta académica</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          Alert.alert(
            'Horarios',
            'Nuestro horario de atención es de lunes a viernes.'
          )
        }
      >
        <Text style={styles.buttonText}>Horarios</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          Alert.alert(
            'Contacto',
            'Comunícate con nuestra institución para más información.'
          )
        }
      >
        <Text style={styles.buttonText}>Contacto</Text>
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
    fontSize: 27,
    fontWeight: 'bold',
    color: '#174A7E',
    marginBottom: 20,
    textAlign: 'center',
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