import { useState } from "react";
import { ScrollView, View, Text, TouchableOpacity, TextInput, StyleSheet, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CalendarPlus, ChevronRight, Clock, CheckCircle2, Wrench, Snowflake, Flame, Settings, Zap } from "lucide-react-native";

const BG = "#07090f";
const CARD = "#0e1420";
const BORDER = "rgba(56,189,248,0.12)";
const ACCENT = "#38bdf8";
const ACCENT_DIM = "rgba(56,189,248,0.08)";
const TEXT = "#f0f6ff";
const MUTED = "#64748b";

const serviceTypes = [
  { icon: Snowflake, label: "AC Repair", price: "From $49" },
  { icon: Flame, label: "Heating", price: "Free Est." },
  { icon: Settings, label: "Tune-Up", price: "From $99" },
  { icon: Zap, label: "Emergency", price: "Call Now", urgent: true },
];

const timeSlots = ["8:00 AM", "10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM", "6:00 PM"];

type Step = 1 | 2 | 3;

export default function BookScreen() {
  const [step, setStep] = useState<Step>(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const canNext1 = !!selectedService;
  const canNext2 = !!selectedTime;
  const canSubmit = name.trim().length > 0 && phone.trim().length >= 10 && address.trim().length > 0;

  if (submitted) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <StatusBar barStyle="light-content" backgroundColor={BG} />
        <View style={styles.successContainer}>
          <CheckCircle2 size={48} color="#34d399" />
          <Text style={styles.successTitle}>You're Booked!</Text>
          <Text style={styles.successSub}>
            A technician will call to confirm within 15 minutes. Check your SMS for updates.
          </Text>
          <View style={styles.confirmCard}>
            <Text style={styles.confirmItem}>Service: {selectedService}</Text>
            <Text style={styles.confirmItem}>Time: {selectedTime}</Text>
            <Text style={styles.confirmItem}>Name: {name}</Text>
          </View>
          <TouchableOpacity style={styles.doneBtn} onPress={() => { setStep(1); setSubmitted(false); setSelectedService(null); setSelectedTime(null); setName(""); setPhone(""); setAddress(""); }}>
            <Text style={styles.doneBtnText}>Book Another</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <StatusBar barStyle="light-content" backgroundColor={BG} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <CalendarPlus size={18} color={ACCENT} />
          <Text style={styles.headerTitle}>Book Service</Text>
        </View>

        {/* Step indicator */}
        <View style={styles.stepRow}>
          {([1, 2, 3] as Step[]).map((s) => (
            <View key={s} style={styles.stepItem}>
              <View style={[styles.stepDot, step >= s && styles.stepDotActive]}>
                <Text style={[styles.stepNum, step >= s && styles.stepNumActive]}>{s}</Text>
              </View>
              <Text style={[styles.stepLabel, step >= s && styles.stepLabelActive]}>
                {s === 1 ? "Service" : s === 2 ? "Time" : "Info"}
              </Text>
              {s < 3 && <View style={[styles.stepLine, step > s && styles.stepLineActive]} />}
            </View>
          ))}
        </View>

        {/* Step 1: Service */}
        {step === 1 && (
          <>
            <Text style={styles.sectionTitle}>What do you need?</Text>
            <View style={styles.serviceGrid}>
              {serviceTypes.map(({ icon: Icon, label, price, urgent }) => (
                <TouchableOpacity
                  key={label}
                  style={[styles.serviceCard, selectedService === label && styles.serviceCardActive, urgent && styles.serviceCardUrgent]}
                  onPress={() => setSelectedService(label)}
                  activeOpacity={0.75}
                >
                  <Icon size={22} color={urgent ? "#ef4444" : selectedService === label ? ACCENT : MUTED} />
                  <Text style={[styles.serviceLabel, urgent && styles.serviceLabelUrgent]}>{label}</Text>
                  <Text style={[styles.servicePrice, urgent && { color: "#ef4444" }]}>{price}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.promoCard}>
              <Text style={styles.promoText}>🎉 Postcard promo applied — $49 diagnostic (was $149)</Text>
            </View>
          </>
        )}

        {/* Step 2: Time */}
        {step === 2 && (
          <>
            <Text style={styles.sectionTitle}>Pick a time slot</Text>
            <Text style={styles.stepSubtitle}>Today · {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</Text>
            <View style={styles.slotGrid}>
              {timeSlots.map((slot) => (
                <TouchableOpacity
                  key={slot}
                  style={[styles.slotCard, selectedTime === slot && styles.slotCardActive]}
                  onPress={() => setSelectedTime(slot)}
                  activeOpacity={0.75}
                >
                  <Clock size={12} color={selectedTime === slot ? ACCENT : MUTED} />
                  <Text style={[styles.slotText, selectedTime === slot && styles.slotTextActive]}>{slot}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* Step 3: Info */}
        {step === 3 && (
          <>
            <Text style={styles.sectionTitle}>Your info</Text>
            {([
              { label: "Full Name", val: name, set: setName, placeholder: "Jane Smith", keyboard: "default" },
              { label: "Phone", val: phone, set: setPhone, placeholder: "(409) 555-0100", keyboard: "phone-pad" },
              { label: "Service Address", val: address, set: setAddress, placeholder: "123 Main St, Beaumont TX", keyboard: "default" },
            ] as any[]).map(({ label, val, set, placeholder, keyboard }) => (
              <View key={label} style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>{label}</Text>
                <TextInput
                  style={styles.input}
                  value={val}
                  onChangeText={set}
                  placeholder={placeholder}
                  placeholderTextColor={MUTED}
                  keyboardType={keyboard}
                  autoCapitalize="words"
                />
              </View>
            ))}
          </>
        )}

        {/* CTA */}
        <TouchableOpacity
          style={[styles.nextBtn, (step === 1 ? !canNext1 : step === 2 ? !canNext2 : !canSubmit) && styles.nextBtnDisabled]}
          onPress={() => {
            if (step === 1 && canNext1) setStep(2);
            else if (step === 2 && canNext2) setStep(3);
            else if (step === 3 && canSubmit) setSubmitted(true);
          }}
          activeOpacity={0.8}
        >
          <Text style={styles.nextBtnText}>{step === 3 ? "Confirm Booking" : "Continue"}</Text>
          <ChevronRight size={16} color="#fff" />
        </TouchableOpacity>

        {step > 1 && (
          <TouchableOpacity onPress={() => setStep((s) => (s - 1) as Step)} style={styles.backBtn}>
            <Text style={styles.backBtnText}>← Back</Text>
          </TouchableOpacity>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  scroll: { flex: 1, backgroundColor: BG },
  content: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 24 },
  header: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 20 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: TEXT, letterSpacing: -0.5 },
  stepRow: { flexDirection: "row", alignItems: "center", marginBottom: 24 },
  stepItem: { flex: 1, flexDirection: "row", alignItems: "center" },
  stepDot: { width: 24, height: 24, borderRadius: 12, backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, alignItems: "center", justifyContent: "center" },
  stepDotActive: { backgroundColor: ACCENT_DIM, borderColor: ACCENT },
  stepNum: { fontSize: 11, fontWeight: "700", color: MUTED },
  stepNumActive: { color: ACCENT },
  stepLabel: { fontSize: 9, color: MUTED, marginLeft: 5, fontWeight: "600" },
  stepLabelActive: { color: ACCENT },
  stepLine: { flex: 1, height: 1, backgroundColor: BORDER, marginHorizontal: 6 },
  stepLineActive: { backgroundColor: ACCENT },
  sectionTitle: { fontSize: 15, fontWeight: "800", color: TEXT, letterSpacing: -0.3, marginBottom: 8 },
  stepSubtitle: { fontSize: 11, color: MUTED, marginBottom: 14 },
  serviceGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 16 },
  serviceCard: { width: "47%", backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 14, padding: 16, alignItems: "center", gap: 8 },
  serviceCardActive: { borderColor: ACCENT, backgroundColor: ACCENT_DIM },
  serviceCardUrgent: { borderColor: "rgba(239,68,68,0.3)", backgroundColor: "rgba(239,68,68,0.06)" },
  serviceLabel: { fontSize: 12, fontWeight: "700", color: TEXT },
  serviceLabelUrgent: { color: "#ef4444" },
  servicePrice: { fontSize: 10, color: ACCENT, fontWeight: "600" },
  promoCard: { backgroundColor: "rgba(52,211,153,0.06)", borderWidth: 1, borderColor: "rgba(52,211,153,0.2)", borderRadius: 10, padding: 12 },
  promoText: { fontSize: 10, color: "#34d399", fontWeight: "600", textAlign: "center" },
  slotGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  slotCard: { width: "30%", backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 12, padding: 12, alignItems: "center", gap: 5 },
  slotCardActive: { borderColor: ACCENT, backgroundColor: ACCENT_DIM },
  slotText: { fontSize: 11, fontWeight: "600", color: MUTED },
  slotTextActive: { color: ACCENT },
  fieldGroup: { marginBottom: 16 },
  fieldLabel: { fontSize: 10, fontWeight: "700", color: MUTED, letterSpacing: 0.5, textTransform: "uppercase", marginBottom: 6 },
  input: { backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 13, fontSize: 14, color: TEXT },
  nextBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: ACCENT, borderRadius: 14, paddingVertical: 16, marginTop: 16 },
  nextBtnDisabled: { opacity: 0.4 },
  nextBtnText: { fontSize: 14, fontWeight: "800", color: "#07090f" },
  backBtn: { alignItems: "center", marginTop: 12 },
  backBtnText: { fontSize: 12, color: MUTED, fontWeight: "600" },
  successContainer: { flex: 1, backgroundColor: BG, alignItems: "center", justifyContent: "center", padding: 32 },
  successTitle: { fontSize: 24, fontWeight: "800", color: TEXT, letterSpacing: -0.5, marginTop: 16, marginBottom: 8 },
  successSub: { fontSize: 13, color: MUTED, textAlign: "center", lineHeight: 20, marginBottom: 24 },
  confirmCard: { backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 14, padding: 16, width: "100%", gap: 8, marginBottom: 24 },
  confirmItem: { fontSize: 12, color: TEXT, fontWeight: "600" },
  doneBtn: { backgroundColor: ACCENT_DIM, borderWidth: 1, borderColor: ACCENT, borderRadius: 12, paddingHorizontal: 32, paddingVertical: 14 },
  doneBtnText: { fontSize: 13, fontWeight: "700", color: ACCENT },
});
