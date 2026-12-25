import React, { useReducer } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native-web';
const StatusBar=()=>null;
const SafeAreaProvider=View, SafeAreaView=View;

import { formatNumber, initialState, operators, pressKey } from '../../expo-calculator/calculator.mjs';

const rows = [
  ['AC', '±', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '⌫', '='],
];

const buttonLabels = {
  AC: 'Очистить',
  '±': 'Изменить знак',
  '%': 'Разделить на сто',
  '⌫': 'Удалить последнюю цифру',
  '.': 'Запятая',
  '÷': 'Разделить',
  '×': 'Умножить',
  '−': 'Вычесть',
  '+': 'Прибавить',
  '=': 'Равно',
};

export default function App() {
  const [state, press] = useReducer(pressKey, initialState);

  return (
    <SafeAreaProvider style={styles.safe}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <Text style={styles.title}>Калькулятор</Text>
          <View style={styles.screen}>
            <Text style={styles.expression} numberOfLines={1} adjustsFontSizeToFit>
              {state.expression || ' '}
            </Text>
            <Text style={styles.display} accessibilityLiveRegion="polite" numberOfLines={1} adjustsFontSizeToFit>
              {formatNumber(state.display)}
            </Text>
            {state.error ? <Text style={styles.error}>{state.error}</Text> : null}
          </View>
          <View style={styles.keyboard}>
            {rows.map((row) => (
              <View style={styles.row} key={row[0]}>
                {row.map((key) => {
                  const isOperator = operators.includes(key);
                  return (
                    <Pressable
                      key={key}
                      accessibilityRole="button"
                      accessibilityLabel={buttonLabels[key] || key}
                      onPress={() => press(key)}
                      style={({ pressed }) => [
                        styles.button,
                        isUtilityKey(key) && styles.utility,
                        isOperator && styles.operator,
                        state.operator === key && styles.selected,
                        key === '=' && styles.equals,
                        pressed && styles.pressed,
                      ]}
                    >
                      <Text style={styles.buttonText}>{key === '.' ? ',' : key}</Text>
                    </Pressable>
                  );
                })}
              </View>
            ))}
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function isUtilityKey(key) {
  return ['AC', '±', '%', '⌫'].includes(key);
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#111827' },
  container: { flex: 1, paddingHorizontal: 18, paddingVertical: 16, maxWidth: 520, width: '100%', alignSelf: 'center' },
  title: { color: '#94a3b8', fontSize: 17, fontWeight: '600', letterSpacing: 0.5 },
  screen: { flex: 1, justifyContent: 'flex-end', alignItems: 'stretch', paddingBottom: 20 },
  expression: { color: '#94a3b8', fontSize: 22, minHeight: 32, textAlign: 'right' },
  display: { color: '#f8fafc', fontSize: 60, fontWeight: '300', textAlign: 'right', fontVariant: ['tabular-nums'] },
  error: { color: '#fca5a5', textAlign: 'right', fontSize: 15 },
  keyboard: { gap: 8, flex: 2, minHeight: 248, maxHeight: 382 },
  row: { flex: 1, flexDirection: 'row', gap: 8 },
  button: { flex: 1, borderRadius: 16, backgroundColor: '#273449', alignItems: 'center', justifyContent: 'center' },
  utility: { backgroundColor: '#475569' },
  operator: { backgroundColor: '#2563eb' },
  selected: { backgroundColor: '#1e40af', borderWidth: 2, borderColor: '#93c5fd' },
  equals: { backgroundColor: '#047857' },
  pressed: { opacity: 0.72 },
  buttonText: { color: '#ffffff', fontSize: 27, fontWeight: '500' },
});
import {createRoot} from 'react-dom/client'; createRoot(document.body).render(<App/>);
