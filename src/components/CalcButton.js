import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function CalcButton({ label, onPress, type = 'num' }) {
  const buttonStyle = [
    styles.btn,
    type === 'op' && styles.btnOp,
    type === 'clear' && styles.btnClear,
  ];

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={() => onPress(label)}
      activeOpacity={0.75}
    >
      <Text style={[styles.text, type === 'op' && styles.textOp]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    flex: 1,
    height: 68,
    margin: 5,
    borderRadius: 14,
    backgroundColor: '#2B2522',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnOp: {
    backgroundColor: '#D6C3A5',
  },
  btnClear: {
    backgroundColor: '#5E3A32',
  },
  text: {
    color: '#F3ECE2',
    fontSize: 24,
    fontWeight: '600',
  },
  textOp: {
    color: '#141210',
  },
});
