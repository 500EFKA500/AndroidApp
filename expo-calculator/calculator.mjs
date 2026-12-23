export const operators = ['+', '−', '×', '÷'];

export const initialState = {
  display: '0',
  left: null,
  operator: null,
  waiting: false,
  finished: false,
  lastOperation: null,
  expression: '',
  error: '',
};

export function formatNumber(value) {
  return String(value).replace('.', ',');
}

function calculate(left, right, operator) {
  switch (operator) {
    case '+': return left + right;
    case '−': return left - right;
    case '×': return left * right;
    case '÷': return left / right;
  }
}

function evaluate(left, operator, right) {
  const expression = `${formatNumber(left)} ${operator} ${formatNumber(right)} =`;
  const result = calculate(left, right, operator);
  if (!Number.isFinite(result)) {
    const error = operator === '÷' && right === 0 ? 'Деление на ноль' : 'Число слишком большое';
    return { ...initialState, display: 'Ошибка', expression, error };
  }
  return {
    ...initialState,
    display: String(Number(result.toPrecision(12))),
    expression,
    finished: true,
    lastOperation: { operator, right },
  };
}

export function pressKey(state, key) {
  if (key === 'AC') return initialState;

  if (operators.includes(key)) {
    if (state.error) return state;
    const current = state.operator && !state.waiting
      ? evaluate(state.left, state.operator, Number(state.display))
      : state;
    if (current.error) return current;
    return {
      ...initialState,
      display: current.display,
      left: Number(current.display),
      operator: key,
      waiting: true,
      expression: `${formatNumber(current.display)} ${key}`,
    };
  }

  if (key === '=') {
    if (state.operator && !state.waiting) {
      return evaluate(state.left, state.operator, Number(state.display));
    }
    if (state.finished && state.lastOperation) {
      const { operator, right } = state.lastOperation;
      return evaluate(Number(state.display), operator, right);
    }
    return state;
  }

  if (key === '⌫') {
    if (state.error || state.waiting || state.finished) return state;
    const shortened = state.display.includes('e') ? '' : state.display.slice(0, -1);
    return { ...state, display: shortened && shortened !== '-' ? shortened : '0' };
  }

  if (key === '±' || key === '%') {
    if (state.error) return state;
    const input = state.waiting ? '0' : state.display;
    const display = key === '%'
      ? String(Number((Number(input) / 100).toPrecision(12)))
      : input.startsWith('-') ? input.slice(1) : '-' + input;
    return {
      ...state,
      display,
      waiting: false,
      lastOperation: null,
      expression: state.finished ? '' : state.expression,
    };
  }

  if (key !== '.' && !/^\d$/.test(key)) return state;
  const current = state.error || state.finished ? initialState : state;
  const input = current.waiting ? '0' : current.display;
  let display = input;
  if (key === '.') {
    if (!input.includes('.') && !input.includes('e')) display = input + '.';
  } else if (input === '0' || input === '-0') {
    display = input.startsWith('-') ? '-' + key : key;
  } else if (input.length < 15 && !input.includes('e')) {
    display = input + key;
  }
  return { ...current, display, waiting: false };
}
