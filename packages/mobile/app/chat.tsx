import { useState, useRef } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, StatusBar, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MessageCircle, Send, Phone } from "lucide-react-native";

const BG = "#07090f";
const CARD = "#0e1420";
const BORDER = "rgba(56,189,248,0.12)";
const ACCENT = "#38bdf8";
const ACCENT_DIM = "rgba(56,189,248,0.08)";
const TEXT = "#f0f6ff";
const MUTED = "#64748b";

type Message = {
  id: string;
  from: "tech" | "user";
  text: string;
  time: string;
};

const initialMessages: Message[] = [
  { id: "1", from: "tech", text: "Hi! I'm David, your assigned technician. I'll be at your address today around 2 PM. Do you have any questions before I arrive?", time: "1:12 PM" },
  { id: "2", from: "user", text: "Great! Is there anything I should do to prepare?", time: "1:14 PM" },
  { id: "3", from: "tech", text: "Just make sure we have clear access to your air handler and outdoor unit. And if you know where your breaker box is, that helps speed things up!", time: "1:15 PM" },
];

const quickReplies = [
  "Where are you now?",
  "Can I reschedule?",
  "What's the ETA?",
  "How much will it cost?",
];

export default function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const scrollRef = useRef<ScrollView>(null);

  const send = () => {
    if (!input.trim()) return;
    const now = new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    setMessages((prev) => [...prev, { id: Date.now().toString(), from: "user", text: input.trim(), time: now }]);
    setInput("");
    // Simulate tech reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), from: "tech", text: "Got it! I'll let you know. Is there anything else you need?", time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) },
      ]);
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 1200);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <StatusBar barStyle="light-content" backgroundColor={BG} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined} keyboardVerticalOffset={0}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.techInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>DC</Text>
            </View>
            <View>
              <Text style={styles.techName}>David Chen</Text>
              <View style={styles.onlineRow}>
                <View style={styles.onlineDot} />
                <Text style={styles.onlineText}>En route · ETA 2:00 PM</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.callBtn}>
            <Phone size={16} color={ACCENT} />
          </TouchableOpacity>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          style={styles.messageList}
          contentContainerStyle={styles.messageContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.dateSep}>
            <Text style={styles.dateSepText}>Today</Text>
          </View>

          {messages.map((msg) => (
            <View key={msg.id} style={[styles.msgRow, msg.from === "user" && styles.msgRowUser]}>
              {msg.from === "tech" && (
                <View style={[styles.msgAvatar, { marginRight: 8 }]}>
                  <Text style={styles.msgAvatarText}>DC</Text>
                </View>
              )}
              <View style={[styles.bubble, msg.from === "user" && styles.bubbleUser]}>
                <Text style={[styles.bubbleText, msg.from === "user" && styles.bubbleTextUser]}>{msg.text}</Text>
                <Text style={[styles.bubbleTime, msg.from === "user" && styles.bubbleTimeUser]}>{msg.time}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Quick replies */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickScroll} contentContainerStyle={styles.quickContent}>
          {quickReplies.map((r) => (
            <TouchableOpacity key={r} style={styles.quickChip} onPress={() => setInput(r)} activeOpacity={0.7}>
              <Text style={styles.quickChipText}>{r}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Input */}
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Message your technician…"
            placeholderTextColor={MUTED}
            multiline
            maxLength={300}
            returnKeyType="send"
            onSubmitEditing={send}
          />
          <TouchableOpacity style={[styles.sendBtn, !input.trim() && styles.sendBtnDisabled]} onPress={send} activeOpacity={0.8}>
            <Send size={16} color="#07090f" />
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: BORDER, backgroundColor: BG },
  techInfo: { flexDirection: "row", alignItems: "center", gap: 10 },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: "rgba(129,140,248,0.15)", borderWidth: 1, borderColor: "rgba(129,140,248,0.25)", alignItems: "center", justifyContent: "center" },
  avatarText: { fontSize: 12, fontWeight: "800", color: "#818cf8" },
  techName: { fontSize: 14, fontWeight: "800", color: TEXT },
  onlineRow: { flexDirection: "row", alignItems: "center", gap: 5, marginTop: 1 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#34d399" },
  onlineText: { fontSize: 10, color: "#34d399", fontWeight: "600" },
  callBtn: { width: 40, height: 40, borderRadius: 12, backgroundColor: ACCENT_DIM, borderWidth: 1, borderColor: BORDER, alignItems: "center", justifyContent: "center" },
  messageList: { flex: 1, backgroundColor: BG },
  messageContent: { paddingHorizontal: 16, paddingVertical: 16, gap: 12 },
  dateSep: { alignItems: "center", marginBottom: 4 },
  dateSepText: { fontSize: 10, color: MUTED, fontWeight: "600", backgroundColor: CARD, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10 },
  msgRow: { flexDirection: "row", alignItems: "flex-end", gap: 0 },
  msgRowUser: { flexDirection: "row-reverse" },
  msgAvatar: { width: 28, height: 28, borderRadius: 14, backgroundColor: "rgba(129,140,248,0.15)", alignItems: "center", justifyContent: "center" },
  msgAvatarText: { fontSize: 9, fontWeight: "800", color: "#818cf8" },
  bubble: { maxWidth: "72%", backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 16, borderBottomLeftRadius: 4, padding: 12, marginLeft: 8 },
  bubbleUser: { backgroundColor: ACCENT, borderColor: ACCENT, borderRadius: 16, borderBottomRightRadius: 4, borderBottomLeftRadius: 16, marginLeft: 0, marginRight: 0 },
  bubbleText: { fontSize: 13, color: TEXT, lineHeight: 18 },
  bubbleTextUser: { color: "#07090f", fontWeight: "600" },
  bubbleTime: { fontSize: 9, color: MUTED, marginTop: 5, textAlign: "right" },
  bubbleTimeUser: { color: "rgba(7,9,15,0.5)" },
  quickScroll: { backgroundColor: BG, borderTopWidth: 1, borderTopColor: BORDER, maxHeight: 48 },
  quickContent: { paddingHorizontal: 16, paddingVertical: 10, gap: 8, flexDirection: "row" },
  quickChip: { backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  quickChipText: { fontSize: 10, color: MUTED, fontWeight: "600" },
  inputRow: { flexDirection: "row", alignItems: "flex-end", gap: 10, paddingHorizontal: 16, paddingVertical: 12, backgroundColor: BG, borderTopWidth: 1, borderTopColor: BORDER },
  input: { flex: 1, backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, color: TEXT, maxHeight: 90 },
  sendBtn: { width: 44, height: 44, borderRadius: 14, backgroundColor: ACCENT, alignItems: "center", justifyContent: "center" },
  sendBtnDisabled: { opacity: 0.4 },
});
