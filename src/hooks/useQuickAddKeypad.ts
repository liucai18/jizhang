import { useCallback, useMemo, useState } from 'react';

function evaluateExpression(expr: string): number {
  const sanitized = expr.replace(/[^0-9.+\-]/g, '');
  if (!sanitized) return 0;

  const tokens = sanitized.match(/[+-]?([0-9]+(\.[0-9]*)?|\.[0-9]+)/g);
  if (!tokens) return 0;

  let sum = 0;
  for (const token of tokens) {
    const val = Number.parseFloat(token);
    if (Number.isFinite(val)) {
      sum += val;
    }
  }
  return Math.max(0, Number(sum.toFixed(2)));
}

export function useQuickAddKeypad() {
  const [expression, setExpression] = useState<string>('0');

  const evaluatedAmount = useMemo(
    () => evaluateExpression(expression),
    [expression]
  );

  const hasOperator = useMemo(
    () => /[+-]/.test(expression.slice(1)),
    [expression]
  );

  const pressDigit = useCallback((digit: string) => {
    setExpression((prev) => {
      if (prev.length >= 14) return prev;
      // Find current active number segment after last operator
      const lastOpIdx = Math.max(prev.lastIndexOf('+'), prev.lastIndexOf('-'));
      const currentSegment = lastOpIdx >= 0 ? prev.slice(lastOpIdx + 1) : prev;

      if (digit === '.') {
        if (currentSegment.includes('.')) return prev;
        if (currentSegment === '') return `${prev}0.`;
        return `${prev}.`;
      }

      if (currentSegment.includes('.')) {
        const [, decimals] = currentSegment.split('.');
        if (decimals && decimals.length >= 2) return prev;
      }

      if (prev === '0') return digit;
      if (currentSegment === '0') {
        return `${prev.slice(0, -1)}${digit}`;
      }
      return `${prev}${digit}`;
    });
  }, []);

  const pressOperator = useCallback((op: '+' | '-') => {
    setExpression((prev) => {
      if (prev === '0' || prev === '') return prev;
      const lastChar = prev.slice(-1);
      if (lastChar === '+' || lastChar === '-') {
        return `${prev.slice(0, -1)}${op}`;
      }
      if (lastChar === '.') {
        return `${prev}0${op}`;
      }
      const computed = evaluateExpression(prev);
      return `${computed}${op}`;
    });
  }, []);

  const pressBackspace = useCallback(() => {
    setExpression((prev) => {
      if (prev.length <= 1) return '0';
      const next = prev.slice(0, -1);
      return next === '' || next === '-' ? '0' : next;
    });
  }, []);

  const commitEvaluation = useCallback((): number => {
    const val = evaluateExpression(expression);
    setExpression(val > 0 ? String(val) : '0');
    return val;
  }, [expression]);

  const resetKeypad = useCallback(() => {
    setExpression('0');
  }, []);

  return {
    expression,
    evaluatedAmount,
    hasOperator,
    pressDigit,
    pressOperator,
    pressBackspace,
    commitEvaluation,
    resetKeypad,
  };
}
