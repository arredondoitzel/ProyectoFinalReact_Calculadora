import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora Básica</Text>
      <Text style={styles.subtitle}>
        React Native · Navegación y operaciones esenciales
      </Text>

      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('Calculator')}
      >
        <Text style={styles.buttonText}>Abrir calculadora</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#141210',
    paddingHorizontal: 24,
  },
  title: {
    color: '#F3ECE2',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    color: '#B8ADA0',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 32,
  },
  button: {
    backgroundColor: '#D6C3A5',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  buttonText: {
    color: '#141210',
    fontSize: 17,
    fontWeight: '700',
  },
});

