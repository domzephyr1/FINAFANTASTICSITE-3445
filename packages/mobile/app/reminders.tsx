import { useState } from "react";
import { ScrollView, View, Text, TouchableOpacity, Switch, StyleSheet, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Bell, CheckCircle2, Clock, AlertTriangle, Plus, Trash2 } from "lucide-react-native";

const BG = "#07090f";
const CARD = "#0e1420";
const BORDER = "rgba(56,189,248,0.12)";
const ACCENT = "#38bdf8";
const ACCENT_DIM = "rgba(56,189,248,0.08)";
const TEXT = "#f0f6ff";
const MUTED = "#64748b";

type Reminder = {
  id: string;
  title: string;
  desc: string;
  dueDate: string;
  daysLeft: number;
  priority: "high" | "medium" | "low";
  enabled: boolean;
  done: boolean;
};

const priorityColors = {
  high: "#ef4444",
  medium: "#fbbf24",
  low: "#34d399",
};

const initialReminders: Reminder[] = [
  { id: "r1", title: "Filter Replacement", desc: "1-inch pleated filter — change every 90 days", dueDate: "Jul 15, 2025", daysLeft: 21, priority: "high", enabled: true, done: false },
  { id: "r2", title: "Annual Tune-Up", desc: "Book 22-point inspection before summer peak", dueDate: "Aug 1, 2025", daysLeft: 38, priority: "medium", enabled: true, done: false },
  { id: "r3", title: "Coil Cleaning", desc: "Outdoor condenser coil — flush debris", dueDate: "Sep 1, 2025", daysLeft: 69, priority: "low", enabled: false, done: false },
  { id: "r4", title: "Drain Pan Check", desc: "Inspect condensate drain for algae buildup", dueDate: "Jun 1, 2025", daysLeft: 0, priority: "high", enabled: true, done: true },
];

const tips = [
  "Change your filter every 60–90 days to maintain airflow and efficiency.",
  "Keep 2 feet of clearance around your outdoor unit — trim shrubs regularly.",
  "Set your thermostat to 78°F when home to save up to 10% on cooling costs.",
  "Run exhaust fans while cooking to reduce indoor humidity.",
];

export default function RemindersScreen() {
  const [reminders, setReminders] = useState<Reminder[]>(initialReminders);
  const [tipIndex] = useState(() => Math.floor(Math.random() * tips.length));

  const toggleEnabled = (id: string) => {
    setReminders((prev) => prev.map((r) => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  const markDone = (id: string) => {
    setReminders((prev) => prev.map((r) => r.id === id ? { ...r, done: !r.done } : r));
  };

  const remove = (id: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
  };

  const active = reminders.filter((r) => !r.done);
  const completed = reminders.filter((r) => r.done);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <StatusBar barStyle="light-content" backgroundColor={BG} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <Bell size={18} color={ACCENT} />
            <Text style={styles.headerTitle}>Reminders</Text>
          </View>
          <TouchableOpacity style={styles.addBtn} activeOpacity={0.75}>
            <Plus size={14} color={ACCENT} />
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Tip card */}
        <View style={styles.tipCard}>
          <Text style={styles.tipLabel}>💡 Maintenance Tip</Text>
          <Text style={styles.tipText}>{tips[tipIndex]}</Text>
        </View>

        {/* Active reminders */}
        <Text style={styles.sectionTitle}>Upcoming</Text>
        <View style={styles.reminderList}>
          {active.map((r) => (
            <View key={r.id} style={[styles.reminderCard, !r.enabled && styles.reminderCardDisabled]}>
              <View style={styles.reminderTop}>
                <View style={styles.reminderMeta}>
                  <View style={[styles.priorityDot, { backgroundColor: priorityColors[r.priority] }]} />
                  <Text style={styles.reminderTitle}>{r.title}</Text>
                  {r.daysLeft <= 7 && r.daysLeft > 0 && (
                    <View style={styles.urgentBadge}>
                      <AlertTriangle size={9} color="#fbbf24" />
                      <Text style={styles.urgentText}>Soon</Text>
                    </View>
                  )}
                </View>
                <Switch
                  value={r.enabled}
                  onValueChange={() => toggleEnabled(r.id)}
                  trackColor={{ false: "#1e293b", true: `rgba(56,189,248,0.3)` }}
                  thumbColor={r.enabled ? ACCENT : MUTED}
                  ios_backgroundColor="#1e293b"
                />
              </View>

              <Text style={styles.reminderDesc}>{r.desc}</Text>

              <View style={styles.reminderBottom}>
                <View style={styles.dueDateRow}>
                  <Clock size={10} color={r.daysLeft <= 7 ? "#fbbf24" : MUTED} />
                  <Text style={[styles.dueDate, r.daysLeft <= 7 && { color: "#fbbf24" }]}>
                    {r.dueDate} · {r.daysLeft}d left
                  </Text>
                </View>
                <View style={styles.actionBtns}>
                  <TouchableOpacity onPress={() => markDone(r.id)} style={styles.doneBtn}>
                    <CheckCircle2 size={13} color="#34d399" />
                    <Text style={styles.doneBtnText}>Done</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => remove(r.id)} style={styles.deleteBtn}>
                    <Trash2 size={13} color={MUTED} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Completed */}
        {completed.length > 0 && (
          <>
            <Text style={[styles.sectionTitle, { marginTop: 8 }]}>Completed</Text>
            <View style={styles.reminderList}>
              {completed.map((r) => (
                <TouchableOpacity key={r.id} onPress={() => markDone(r.id)} style={styles.completedCard} activeOpacity={0.75}>
                  <CheckCircle2 size={14} color="#34d399" />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.completedTitle}>{r.title}</Text>
                    <Text style={styles.completedDate}>{r.dueDate}</Text>
                  </View>
                  <TouchableOpacity onPress={() => remove(r.id)}>
                    <Trash2 size={13} color={MUTED} />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* Schedule CTA */}
        <View style={styles.scheduleCTA}>
          <Text style={styles.ctaText}>Ready to book your next service?</Text>
          <Text style={styles.ctaSub}>We'll have a tech there same day.</Text>
          <TouchableOpacity style={styles.ctaBtn} activeOpacity={0.85}>
            <Bell size={14} color="#07090f" />
            <Text style={styles.ctaBtnText}>Book & Set Reminder</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 16 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  scroll: { flex: 1, backgroundColor: BG },
  content: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 32 },
  headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: TEXT, letterSpacing: -0.5 },
  addBtn: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: ACCENT_DIM, borderWidth: 1, borderColor: BORDER, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 7 },
  addBtnText: { fontSize: 12, fontWeight: "700", color: ACCENT },
  tipCard: { backgroundColor: "rgba(56,189,248,0.05)", borderWidth: 1, borderColor: "rgba(56,189,248,0.15)", borderRadius: 14, padding: 14, marginBottom: 20 },
  tipLabel: { fontSize: 10, fontWeight: "700", color: ACCENT, marginBottom: 6, letterSpacing: 0.3 },
  tipText: { fontSize: 12, color: TEXT, lineHeight: 18 },
  sectionTitle: { fontSize: 11, fontWeight: "800", color: MUTED, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10 },
  reminderList: { gap: 10, marginBottom: 4 },
  reminderCard: { backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 14, padding: 14 },
  reminderCardDisabled: { opacity: 0.5 },
  reminderTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 6 },
  reminderMeta: { flexDirection: "row", alignItems: "center", gap: 7, flex: 1 },
  priorityDot: { width: 7, height: 7, borderRadius: 4 },
  reminderTitle: { fontSize: 13, fontWeight: "700", color: TEXT, flex: 1 },
  urgentBadge: { flexDirection: "row", alignItems: "center", gap: 3, backgroundColor: "rgba(251,191,36,0.1)", borderWidth: 1, borderColor: "rgba(251,191,36,0.2)", borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  urgentText: { fontSize: 8, fontWeight: "800", color: "#fbbf24" },
  reminderDesc: { fontSize: 11, color: MUTED, lineHeight: 16, marginBottom: 10 },
  reminderBottom: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  dueDateRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  dueDate: { fontSize: 10, color: MUTED, fontWeight: "600" },
  actionBtns: { flexDirection: "row", alignItems: "center", gap: 8 },
  doneBtn: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "rgba(52,211,153,0.08)", borderWidth: 1, borderColor: "rgba(52,211,153,0.2)", borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
  doneBtnText: { fontSize: 10, fontWeight: "700", color: "#34d399" },
  deleteBtn: { width: 30, height: 30, borderRadius: 8, backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, alignItems: "center", justifyContent: "center" },
  completedCard: { backgroundColor: CARD, borderWidth: 1, borderColor: "rgba(52,211,153,0.15)", borderRadius: 14, padding: 14, flexDirection: "row", alignItems: "center", gap: 12 },
  completedTitle: { fontSize: 12, fontWeight: "700", color: MUTED, textDecorationLine: "line-through" },
  completedDate: { fontSize: 10, color: MUTED, marginTop: 2 },
  scheduleCTA: { marginTop: 12, backgroundColor: ACCENT_DIM, borderWidth: 1, borderColor: BORDER, borderRadius: 16, padding: 20, alignItems: "center" },
  ctaText: { fontSize: 14, fontWeight: "800", color: TEXT, letterSpacing: -0.3, marginBottom: 4 },
  ctaSub: { fontSize: 11, color: MUTED, marginBottom: 14 },
  ctaBtn: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: ACCENT, borderRadius: 12, paddingHorizontal: 20, paddingVertical: 13 },
  ctaBtnText: { fontSize: 13, fontWeight: "800", color: "#07090f" },
});
