import { ScrollView, View, Text, TouchableOpacity, StyleSheet, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Wind, CalendarPlus, MessageCircle, Zap, Star, Clock, ChevronRight, Activity } from "lucide-react-native";
import { router } from "expo-router";

const BG = "#07090f";
const CARD = "#0e1420";
const BORDER = "rgba(56,189,248,0.12)";
const ACCENT = "#38bdf8";
const ACCENT_DIM = "rgba(56,189,248,0.08)";
const TEXT = "#f0f6ff";
const MUTED = "#64748b";

const stats = [
  { label: "Jobs Done", value: "12,400+" },
  { label: "Avg Rating", value: "4.9★" },
  { label: "Response", value: "<2 hrs" },
];

const quickActions = [
  { icon: CalendarPlus, label: "Book Service", sub: "Same-day available", route: "/book" as const, accent: ACCENT },
  { icon: MessageCircle, label: "Chat Tech", sub: "1 unread message", route: "/chat" as const, accent: "#818cf8" },
  { icon: Zap, label: "Emergency", sub: "24/7 dispatch", route: "/book" as const, accent: "#ef4444" },
];

const nextMaintenance = {
  system: "Carrier 3-Ton AC",
  due: "August 2025",
  daysLeft: 47,
  lastService: "Feb 12, 2025",
};

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <StatusBar barStyle="light-content" backgroundColor={BG} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <View style={styles.logoBox}>
              <Wind size={16} color={ACCENT} />
            </View>
            <View>
              <Text style={styles.brandName}>Fantastic HVAC</Text>
              <Text style={styles.brandSub}>Dashboard</Text>
            </View>
          </View>
          <View style={styles.onlinePill}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>Online</Text>
          </View>
        </View>

        {/* Welcome */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>Good morning 👋</Text>
          <Text style={styles.welcomeSub}>Your HVAC system is running normally.</Text>
          <View style={styles.statsRow}>
            {stats.map(({ label, value }) => (
              <View key={label} style={styles.statItem}>
                <Text style={styles.statValue}>{value}</Text>
                <Text style={styles.statLabel}>{label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {quickActions.map(({ icon: Icon, label, sub, route, accent }) => (
            <TouchableOpacity
              key={label}
              style={styles.actionCard}
              onPress={() => router.push(route)}
              activeOpacity={0.75}
            >
              <View style={[styles.actionIcon, { backgroundColor: `${accent}18`, borderColor: `${accent}30` }]}>
                <Icon size={20} color={accent} />
              </View>
              <Text style={styles.actionLabel}>{label}</Text>
              <Text style={styles.actionSub}>{sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Next Maintenance */}
        <Text style={styles.sectionTitle}>Next Maintenance</Text>
        <View style={styles.maintenanceCard}>
          <View style={styles.maintenanceTop}>
            <View>
              <Text style={styles.maintenanceSystem}>{nextMaintenance.system}</Text>
              <Text style={styles.maintenanceDue}>Due: {nextMaintenance.due}</Text>
            </View>
            <View style={styles.daysLeftBadge}>
              <Clock size={12} color={ACCENT} />
              <Text style={styles.daysLeftText}>{nextMaintenance.daysLeft}d</Text>
            </View>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressBar, { width: `${100 - (nextMaintenance.daysLeft / 180) * 100}%` }]} />
          </View>
          <View style={styles.maintenanceBottom}>
            <Text style={styles.lastService}>Last service: {nextMaintenance.lastService}</Text>
            <TouchableOpacity onPress={() => router.push("/book")} style={styles.scheduleBtn}>
              <Text style={styles.scheduleBtnText}>Schedule</Text>
              <ChevronRight size={12} color={ACCENT} />
            </TouchableOpacity>
          </View>
        </View>

        {/* System Health */}
        <Text style={styles.sectionTitle}>System Health</Text>
        <View style={styles.healthCard}>
          {[
            { label: "Refrigerant", value: 98, color: "#34d399" },
            { label: "Filter", value: 71, color: ACCENT },
            { label: "Compressor", value: 95, color: "#34d399" },
            { label: "Blower", value: 88, color: ACCENT },
          ].map(({ label, value, color }) => (
            <View key={label} style={styles.healthRow}>
              <View style={styles.healthLabelRow}>
                <Activity size={11} color={color} />
                <Text style={styles.healthLabel}>{label}</Text>
              </View>
              <View style={styles.healthBarTrack}>
                <View style={[styles.healthBarFill, { width: `${value}%`, backgroundColor: color }]} />
              </View>
              <Text style={[styles.healthPct, { color }]}>{value}%</Text>
            </View>
          ))}
        </View>

        {/* Recent review teaser */}
        <View style={styles.reviewTeaser}>
          <Star size={12} color="#fbbf24" />
          <Text style={styles.reviewText}>"Fast, honest, professional. Best in Beaumont." — Sandra M.</Text>
        </View>

        <View style={{ height: 16 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  scroll: { flex: 1, backgroundColor: BG },
  content: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  logoRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  logoBox: { width: 32, height: 32, borderRadius: 9, backgroundColor: ACCENT_DIM, borderWidth: 1, borderColor: BORDER, alignItems: "center", justifyContent: "center" },
  brandName: { fontSize: 15, fontWeight: "800", color: TEXT, letterSpacing: -0.4 },
  brandSub: { fontSize: 10, color: MUTED, fontWeight: "500" },
  onlinePill: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: "rgba(52,211,153,0.08)", borderWidth: 1, borderColor: "rgba(52,211,153,0.2)", borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#34d399" },
  onlineText: { fontSize: 10, color: "#34d399", fontWeight: "700" },
  welcomeCard: { backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 16, padding: 18, marginBottom: 20 },
  welcomeTitle: { fontSize: 18, fontWeight: "800", color: TEXT, letterSpacing: -0.5, marginBottom: 4 },
  welcomeSub: { fontSize: 12, color: MUTED, marginBottom: 16 },
  statsRow: { flexDirection: "row", gap: 0 },
  statItem: { flex: 1, alignItems: "center" },
  statValue: { fontSize: 16, fontWeight: "800", color: ACCENT, letterSpacing: -0.5 },
  statLabel: { fontSize: 9, color: MUTED, fontWeight: "600", marginTop: 2 },
  sectionTitle: { fontSize: 11, fontWeight: "800", color: MUTED, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10, marginTop: 4 },
  actionsGrid: { flexDirection: "row", gap: 10, marginBottom: 20, flexWrap: "wrap" },
  actionCard: { flex: 1, minWidth: 90, backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 14, padding: 14, alignItems: "flex-start" },
  actionIcon: { width: 36, height: 36, borderRadius: 10, borderWidth: 1, alignItems: "center", justifyContent: "center", marginBottom: 10 },
  actionLabel: { fontSize: 12, fontWeight: "800", color: TEXT, marginBottom: 3 },
  actionSub: { fontSize: 9, color: MUTED },
  maintenanceCard: { backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 16, padding: 16, marginBottom: 20 },
  maintenanceTop: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 },
  maintenanceSystem: { fontSize: 13, fontWeight: "800", color: TEXT, marginBottom: 3 },
  maintenanceDue: { fontSize: 11, color: MUTED },
  daysLeftBadge: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: ACCENT_DIM, borderWidth: 1, borderColor: BORDER, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  daysLeftText: { fontSize: 11, fontWeight: "700", color: ACCENT },
  progressTrack: { height: 4, backgroundColor: "rgba(255,255,255,0.06)", borderRadius: 2, marginBottom: 12 },
  progressBar: { height: 4, backgroundColor: ACCENT, borderRadius: 2 },
  maintenanceBottom: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  lastService: { fontSize: 10, color: MUTED },
  scheduleBtn: { flexDirection: "row", alignItems: "center", gap: 4 },
  scheduleBtnText: { fontSize: 11, fontWeight: "700", color: ACCENT },
  healthCard: { backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 16, padding: 16, marginBottom: 16, gap: 12 },
  healthRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  healthLabelRow: { flexDirection: "row", alignItems: "center", gap: 5, width: 90 },
  healthLabel: { fontSize: 11, color: MUTED, fontWeight: "600" },
  healthBarTrack: { flex: 1, height: 4, backgroundColor: "rgba(255,255,255,0.06)", borderRadius: 2 },
  healthBarFill: { height: 4, borderRadius: 2 },
  healthPct: { fontSize: 10, fontWeight: "700", width: 32, textAlign: "right" },
  reviewTeaser: { flexDirection: "row", alignItems: "center", gap: 8, backgroundColor: "rgba(251,191,36,0.06)", borderWidth: 1, borderColor: "rgba(251,191,36,0.15)", borderRadius: 12, padding: 12 },
  reviewText: { flex: 1, fontSize: 10, color: MUTED, lineHeight: 14, fontStyle: "italic" },
});
