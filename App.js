import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        ¡Bienvenido a TECNOACCESS Sistema de Parqueaderos !
      </Text>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>Estado de la aplicación</Text>
        <Text style={styles.estado}>
           La aplicación se encuentra activa y lista para usar.
        </Text>
      </View>

      <View style={styles.descripcion}>
        <Text style={styles.textoDescripcion}>
          Esta aplicación permite consultar la disponibilidad de parqueaderos públicos,
          visualizar información de los espacios de estacionamiento y facilitar la
          búsqueda de un lugar para parquear de forma rápida y organizada.
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#a8d4f8',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#a76743',
    textAlign: 'center',
    marginBottom: 30,
  },

  tarjeta: {
    width: '90%',
    backgroundColor: '#e9eef1',
    padding: 20,
    borderRadius: 12,
    elevation: 5,
    marginBottom: 25,
    alignItems: 'center',
  },

  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 10,
  },

  estado: {
    fontSize: 16,
    color: '#2e2e2d',
    textAlign: 'center',
  },

  descripcion: {
    width: '90%',
    backgroundColor: '#ecf0f3',
    padding: 20,
    borderRadius: 12,
  },

  textoDescripcion: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    lineHeight: 24,
  },
});