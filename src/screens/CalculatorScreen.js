import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CalcButton from '../components/CalcButton';

const FILAS = [
  ['7', '8', '9', '÷'],
  ['4', '5', '6', '×'],
  ['1', '2', '3', '-'],
  ['C', '0', '=', '+'],
];

export default function CalculatorScreen() {
  const [actual, setActual] = useState('0');
  const [anterior, setAnterior] = useState(null);
  const [operador, setOperador] = useState(null);
  const [reiniciar, setReiniciar] = useState(false);

  const operar = (a, b, op) => {
    const n1 = parseFloat(a);
    const n2 = parseFloat(b);
    if (Number.isNaN(n1) || Number.isNaN(n2)) return 'Error';
    if (op === '+') return String(n1 + n2);
    if (op === '-') return String(n1 - n2);
    if (op === '×') return String(n1 * n2);
    if (op === '÷') return n2 === 0 ? 'Error' : String(n1 / n2);
    return b;
  };

  const alPresionar = (valor) => {
    if (valor === 'C') {
      setActual('0');
      setAnterior(null);
      setOperador(null);
      setReiniciar(false);
      return;
    }

    if (['+', '-', '×', '÷'].includes(valor)) {
      if (anterior !== null && operador && !reiniciar) {
        const res = operar(anterior, actual, operador);
        setActual(res);
        setAnterior(res === 'Error' ? null : res);
      } else {
        setAnterior(actual === 'Error' ? '0' : actual);
      }
      setOperador(valor);
      setReiniciar(true);
      return;
    }

    if (valor === '=') {
      if (anterior !== null && operador) {
        const res = operar(anterior, actual, operador);
        setActual(res);
        setAnterior(null);
        setOperador(null);
        setReiniciar(true);
      }
      return;
    }

    if (reiniciar || actual === '0' || actual === 'Error') {
      setActual(valor);
      setReiniciar(false);
    } else {
      setActual(actual + valor);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.previo}>
          {anterior !== null && operador ? `${anterior} ${operador}` : ' '}
        </Text>
        <Text style={styles.resultado} numberOfLines={1} adjustsFontSizeToFit>
          {actual}
        </Text>
      </View>

      <View style={styles.teclado}>
        {FILAS.map((fila, i) => (
          <View key={i} style={styles.fila}>
            {fila.map((etiqueta) => {
              const tipo =
                etiqueta === 'C'
                  ? 'clear'
                  : ['+', '-', '×', '÷', '='].includes(etiqueta)
                  ? 'op'
                  : 'num';

              return (
                <CalcButton
                  key={etiqueta}
                  label={etiqueta}
                  type={tipo}
                  onPress={alPresionar}
                />
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#141210',
    padding: 12,
  },
  display: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  previo: {
    color: '#B8ADA0',
    fontSize: 20,
    marginBottom: 6,
  },
  resultado: {
    color: '#F3ECE2',
    fontSize: 52,
    fontWeight: '300',
  },
  teclado: {
    flexDirection: 'column',
    paddingBottom: 10,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

