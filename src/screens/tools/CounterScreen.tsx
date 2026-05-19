import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { CountdownTimer, RepCounter } from '../../components/workout/TimerWidgets';

const TOOLS = ['Rep Counter', 'Push-Up', 'Pull-Up', 'Timer'];

export const CounterScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const C = useTheme();
  const [activeTab, setActiveTab] = useState(0);
  const [timerSecs, setTimerSecs] = useState(60);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: C.background }]}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[styles.back, { color: C.primary }]}>← Back</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: C.text }]}>🔢 Tools</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsScroll} contentContainerStyle={styles.tabsContent}>
        {TOOLS.map((t, i) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, { backgroundColor: activeTab === i ? C.primary : C.card, borderColor: activeTab === i ? C.primary : C.border }]}
            onPress={() => setActiveTab(i)}
          >
            <Text style={[styles.tabText, { color: activeTab === i ? '#fff' : C.textSecondary }]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.scroll}>
        {activeTab === 0 && (
          <View style={[styles.toolCard, { backgroundColor: C.card, borderColor: C.border }]}>
            <Text style={[styles.toolTitle, { color: C.text }]}>Rep Counter</Text>
            <Text style={[styles.toolSub, { color: C.textSecondary }]}>Tap + to count your reps</Text>
            <RepCounter color={C.primary} label="Total Reps" />
          </View>
        )}
        {activeTab === 1 && (
          <View style={[styles.toolCard, { backgroundColor: C.card, borderColor: C.border }]}>
            <Text style={[styles.toolTitle, { color: C.text }]}>Push-Up Counter</Text>
            <Text style={[styles.toolSub, { color: C.textSecondary }]}>Count your push-up reps</Text>
            <RepCounter color="#FF6584" label="Push-Ups" target={50} />
          </View>
        )}
        {activeTab === 2 && (
          <View style={[styles.toolCard, { backgroundColor: C.card, borderColor: C.border }]}>
            <Text style={[styles.toolTitle, { color: C.text }]}>Pull-Up Counter</Text>
            <Text style={[styles.toolSub, { color: C.textSecondary }]}>Count your pull-up reps</Text>
            <RepCounter color="#6C63FF" label="Pull-Ups" target={20} />
          </View>
        )}
        {activeTab === 3 && (
          <View style={[styles.toolCard, { backgroundColor: C.card, borderColor: C.border }]}>
            <Text style={[styles.toolTitle, { color: C.text }]}>Countdown Timer</Text>
            <Text style={[styles.toolSub, { color: C.textSecondary }]}>Set your rest or workout timer</Text>
            <View style={styles.timerPresets}>
              {[30, 60, 90, 120, 180, 300].map(s => (
                <TouchableOpacity key={s} style={[styles.preset, { backgroundColor: timerSecs === s ? C.primary : C.backgroundTertiary }]} onPress={() => setTimerSecs(s)}>
                  <Text style={[styles.presetText, { color: timerSecs === s ? '#fff' : C.textSecondary }]}>{s < 60 ? `${s}s` : `${s / 60}m`}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <CountdownTimer initialSeconds={timerSecs} color={C.primary} label="Countdown" />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 },
  back: { fontSize: 16, fontWeight: '600' },
  title: { fontSize: 22, fontWeight: '900' },
  tabsScroll: { marginBottom: 16 },
  tabsContent: { paddingHorizontal: 20, gap: 8 },
  tab: { paddingHorizontal: 18, paddingVertical: 9, borderRadius: 20, borderWidth: 1, marginRight: 8 },
  tabText: { fontSize: 13, fontWeight: '700' },
  scroll: { paddingHorizontal: 20, paddingBottom: 40 },
  toolCard: { borderRadius: 20, padding: 24, borderWidth: 1 },
  toolTitle: { fontSize: 22, fontWeight: '900', textAlign: 'center', marginBottom: 6 },
  toolSub: { fontSize: 13, textAlign: 'center', marginBottom: 20 },
  timerPresets: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 20 },
  preset: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
  presetText: { fontSize: 13, fontWeight: '700' },
});
