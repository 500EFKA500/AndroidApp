import React, { useReducer } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { formatNumber, initialState, operators, pressKey } from './calculator.mjs';

const rows = [
  ['AC', '⌫', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];
export default function App() {
  const [state, press] = useReducer(pressKey, initialState);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      <View style={styles.container}>
        <Text style={styles.title}>Калькулятор</Text>
        <View style={styles.screen}>
          <Text style={styles.expression}>{state.expression || ' '}</Text>
          <Text style={styles.display} numberOfLines={1} adjustsFontSizeToFit>{formatNumber(state.display)}</Text>
        </View>
        <View style={styles.keyboard}>
          {rows.map((row, rowIndex) => (
            <View style={styles.row} key={rowIndex}>
              {row.map((key) => {
                const isOperator = operators.includes(key);
                return (
                  <TouchableOpacity key={key} accessibilityRole="button" accessibilityLabel={key} onPress={() => press(key)}
                    style={[styles.button, (key === 'AC' || (key === '0')) && styles.wide, (key === 'AC' || key === '⌫') && styles.utility, isOperator && styles.operator, key === '=' && styles.equals]}>
                    <Text style={styles.buttonText}>{key === '.' ? ',' : key}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#111827' },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 28, paddingBottom: 24, maxWidth: 520, width: '100%', alignSelf: 'center' },
  title: { color: '#94a3b8', fontSize: 17, fontWeight: '600', letterSpacing: 0.5 },
  screen: { flex: 1, justifyContent: 'flex-end', alignItems: 'flex-end', paddingBottom: 28 },
  expression: { color: '#94a3b8', fontSize: 22, minHeight: 32 },
  display: { color: '#f8fafc', fontSize: 64, fontWeight: '300' },
  keyboard: { gap: 10 },
  row: { flexDirection: 'row', gap: 10 },
  button: { flex: 1, height: 68, borderRadius: 18, backgroundColor: '#273449', alignItems: 'center', justifyContent: 'center' },
  wide: { flex: 2, marginRight: 0 },
  utility: { backgroundColor: '#475569' },
  operator: { backgroundColor: '#2563eb' },
  equals: { backgroundColor: '#10b981' },
  buttonText: { color: '#ffffff', fontSize: 27, fontWeight: '500' },
});
