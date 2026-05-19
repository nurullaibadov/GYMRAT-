import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

interface TimerProps {
  initialSeconds: number;
  onComplete?: () => void;
  autoStart?: boolean;
  label?: string;
  color?: string;
}

export const CountdownTimer: React.FC<TimerProps> = ({ initialSeconds, onComplete, autoStart = false, label, color }) => {
  const C = useTheme();
  const [seconds, setSeconds] = useState(initialSeconds);
  const [running, setRunning] = useState(autoStart);
  const ref = useRef<ReturnType<typeof setInterval> | null>(null);
  const clr = color || C.primary;

  useEffect(() => {
    setSeconds(initialSeconds);
    setRunning(autoStart);
  }, [initialSeconds]);

  useEffect(() => {
    if (running) {
      ref.current = setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) {
            clearInterval(ref.current!);
            setRunning(false);
            onComplete?.();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(ref.current!);
    }
    return () => clearInterval(ref.current!);
  }, [running]);

  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  const progress = initialSeconds > 0 ? seconds / initialSeconds : 0;

  return (
    <View style={styles.wrap}>
      {label && <Text style={[styles.label, { color: C.textSecondary }]}>{label}</Text>}
      <View style={[styles.display, { borderColor: clr + '44' }]}>
        <Text style={[styles.time, { color: clr }]}>{mins}:{secs}</Text>
        <Text style={[styles.pct, { color: C.textSecondary }]}>{Math.round(progress * 100)}%</Text>
      </View>
      <View style={styles.controls}>
        <TouchableOpacity style={[styles.btn, { backgroundColor: clr + '22', borderColor: clr }]} onPress={() => setRunning(!running)}>
          <Text style={[styles.btnText, { color: clr }]}>{running ? '⏸ Pause' : '▶ Start'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, { backgroundColor: C.border }]} onPress={() => { setSeconds(initialSeconds); setRunning(false); }}>
          <Text style={[styles.btnText, { color: C.textSecondary }]}>↺ Reset</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

interface CounterProps {
  label?: string;
  color?: string;
  onCountChange?: (n: number) => void;
  target?: number;
}

export const RepCounter: React.FC<CounterProps> = ({ label, color, onCountChange, target }) => {
  const C = useTheme();
  const [count, setCount] = useState(0);
  const clr = color || C.primary;

  const increment = () => { const n = count + 1; setCount(n); onCountChange?.(n); };
  const decrement = () => { const n = Math.max(0, count - 1); setCount(n); onCountChange?.(n); };
  const reset = () => { setCount(0); onCountChange?.(0); };

  const pct = target ? Math.min(count / target, 1) : 0;

  return (
    <View style={styles.counterWrap}>
      {label && <Text style={[styles.label, { color: C.textSecondary }]}>{label}</Text>}
      {target && (
        <Text style={[styles.target, { color: C.textSecondary }]}>
          {count} / {target} {pct >= 1 ? '✅' : ''}
        </Text>
      )}
      <View style={[styles.countDisplay, { borderColor: clr + '44' }]}>
        <Text style={[styles.count, { color: clr }]}>{count}</Text>
      </View>
      <View style={styles.counterBtns}>
        <TouchableOpacity style={[styles.countBtn, { backgroundColor: C.border }]} onPress={decrement}>
          <Text style={[styles.countBtnText, { color: C.text }]}>−</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.countBtnLg, { backgroundColor: clr }]} onPress={increment}>
          <Text style={[styles.countBtnTextLg]}>+1</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.countBtn, { backgroundColor: C.border }]} onPress={reset}>
          <Text style={[styles.countBtnText, { color: C.textSecondary }]}>↺</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', padding: 16 },
  label: { fontSize: 13, marginBottom: 8, fontWeight: '600' },
  display: { borderWidth: 2, borderRadius: 20, paddingHorizontal: 32, paddingVertical: 20, alignItems: 'center', marginBottom: 16 },
  time: { fontSize: 52, fontWeight: '800', letterSpacing: 2, fontVariant: ['tabular-nums'] },
  pct: { fontSize: 12, marginTop: 4 },
  controls: { flexDirection: 'row', gap: 12 },
  btn: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12, borderWidth: 1 },
  btnText: { fontSize: 14, fontWeight: '600' },
  counterWrap: { alignItems: 'center', padding: 16 },
  target: { fontSize: 13, marginBottom: 8 },
  countDisplay: { borderWidth: 2, borderRadius: 20, width: 160, height: 160, alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  count: { fontSize: 72, fontWeight: '900', fontVariant: ['tabular-nums'] },
  counterBtns: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  countBtn: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  countBtnText: { fontSize: 22, fontWeight: '700' },
  countBtnLg: { width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  countBtnTextLg: { color: '#fff', fontSize: 24, fontWeight: '900' },
});
