import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const rows = [
  ['AC', '⌫', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
];
const operators = ['+', '−', '×', '÷'];

function calculate(a, b, operator) {
  switch (operator) {
    case '+': return a + b;
    case '−': return a - b;
    case '×': return a * b;
    case '÷': return b === 0 ? null : a / b;
    default: return b;
  }
}

export default function App() {
  const [display, setDisplay] = useState('0');
  const [first, setFirst] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const [finished, setFinished] = useState(false);

  function press(key) {
    if (key === 'AC') {
      setDisplay('0'); setFirst(null); setOperator(null); setWaiting(false); setFinished(false);
      return;
    }
    if (key === '⌫') {
      if (waiting || display === 'Ошибка') return;
      setDisplay(display.length <= 1 || (display.length === 2 && display[0] === '-') ? '0' : display.slice(0, -1));
      return;
    }
    if (operators.includes(key)) {
      if (display === 'Ошибка') return;
      let value = Number(display);
      if (operator && !waiting) {
        value = calculate(first, value, operator);
        if (value === null || !Number.isFinite(value)) {
          setDisplay('Ошибка'); setFirst(null); setOperator(null); setWaiting(false); return;
        }
        value = Number(value.toPrecision(12));
        setDisplay(String(value));
      }
      setFirst(value); setOperator(key); setWaiting(true); setFinished(false);
      return;
    }
    if (key === '=') {
      if (!operator || waiting || display === 'Ошибка') return;
      const result = calculate(first, Number(display), operator);
      setDisplay(result === null || !Number.isFinite(result) ? 'Ошибка' : String(Number(result.toPrecision(12))));
      setFirst(null); setOperator(null); setWaiting(false); setFinished(true);
      return;
    }
    const reset = waiting || finished || display === 'Ошибка';
    if (key === '.') {
      if (reset) setDisplay('0.');
      else if (!display.includes('.')) setDisplay(display + '.');
    } else if (reset || display === '0') {
      setDisplay(key);
    } else if (display.length < 15) {
      setDisplay(display + key);
    }
    setWaiting(false); setFinished(false);
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      <View style={styles.container}>
        <Text style={styles.title}>Калькулятор</Text>
        <View style={styles.screen}>
          <Text style={styles.expression}>{operator ? `${first} ${operator}` : ' '}</Text>
          <Text style={styles.display} numberOfLines={1} adjustsFontSizeToFit>{display.replace('.', ',')}</Text>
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
