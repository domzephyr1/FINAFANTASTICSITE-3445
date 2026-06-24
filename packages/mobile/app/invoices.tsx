import { useState } from "react";
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, StatusBar, Modal } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FileText, CheckCircle2, Clock, DollarSign, ChevronRight, X } from "lucide-react-native";

const BG = "#07090f";
const CARD = "#0e1420";
const BORDER = "rgba(56,189,248,0.12)";
const ACCENT = "#38bdf8";
const ACCENT_DIM = "rgba(56,189,248,0.08)";
const TEXT = "#f0f6ff";
const MUTED = "#64748b";

type Invoice = {
  id: string;
  service: string;
  date: string;
  amount: number;
  status: "paid" | "pending" | "overdue";
  tech: string;
  items: { desc: string; cost: number }[];
};

const invoices: Invoice[] = [
  {
    id: "INV-2025-041",
    service: "AC Repair — Capacitor Replacement",
    date: "Jun 18, 2025",
    amount: 49,
    status: "paid",
    tech: "David Chen",
    items: [
      { desc: "Diagnostic fee", cost: 149 },
      { desc: "Postcard promo credit", cost: -100 },
      { desc: "Capacitor (5/45 MFD)", cost: 0 },
    ],
  },
  {
    id: "INV-2025-028",
    service: "Annual Maintenance Tune-Up",
    date: "Feb 12, 2025",
    amount: 99,
    status: "paid",
    tech: "Mike Hargrove",
    items: [
      { desc: "22-point inspection", cost: 79 },
      { desc: "Filter replacement", cost: 20 },
    ],
  },
  {
    id: "INV-2025-056",
    service: "Duct Cleaning — 2,200 sq ft",
    date: "Jul 1, 2025",
    amount: 229,
    status: "pending",
    tech: "Aisha Brooks",
    items: [
      { desc: "Full system duct cleaning", cost: 199 },
      { desc: "Duct sealing (3 joints)", cost: 30 },
    ],
  },
];

const statusColors = {
  paid: "#34d399",
  pending: "#fbbf24",
  overdue: "#ef4444",
};

export default function InvoicesScreen() {
  const [selected, setSelected] = useState<Invoice | null>(null);

  const total = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const pending = invoices.filter((i) => i.status === "pending").reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <StatusBar barStyle="light-content" backgroundColor={BG} />
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <FileText size={18} color={ACCENT} />
          <Text style={styles.headerTitle}>Invoices</Text>
        </View>

        {/* Summary cards */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <DollarSign size={14} color="#34d399" />
            <Text style={styles.summaryValue}>${total}</Text>
            <Text style={styles.summaryLabel}>Total Spent</Text>
          </View>
          <View style={styles.summaryCard}>
            <Clock size={14} color="#fbbf24" />
            <Text style={[styles.summaryValue, { color: "#fbbf24" }]}>${pending}</Text>
            <Text style={styles.summaryLabel}>Pending</Text>
          </View>
          <View style={styles.summaryCard}>
            <CheckCircle2 size={14} color={ACCENT} />
            <Text style={styles.summaryValue}>{invoices.filter((i) => i.status === "paid").length}</Text>
            <Text style={styles.summaryLabel}>Paid</Text>
          </View>
        </View>

        {/* Invoice list */}
        <Text style={styles.sectionTitle}>All Invoices</Text>
        <View style={styles.invoiceList}>
          {invoices.map((inv) => (
            <TouchableOpacity key={inv.id} style={styles.invoiceCard} onPress={() => setSelected(inv)} activeOpacity={0.75}>
              <View style={styles.invoiceTop}>
                <Text style={styles.invoiceId}>{inv.id}</Text>
                <View style={[styles.statusBadge, { backgroundColor: `${statusColors[inv.status]}18`, borderColor: `${statusColors[inv.status]}30` }]}>
                  <Text style={[styles.statusText, { color: statusColors[inv.status] }]}>{inv.status}</Text>
                </View>
              </View>
              <Text style={styles.invoiceService}>{inv.service}</Text>
              <View style={styles.invoiceBottom}>
                <Text style={styles.invoiceDate}>{inv.date} · {inv.tech}</Text>
                <View style={styles.invoiceAmountRow}>
                  <Text style={styles.invoiceAmount}>${inv.amount}</Text>
                  <ChevronRight size={14} color={MUTED} />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Invoice detail modal */}
      <Modal visible={!!selected} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selected?.id}</Text>
              <TouchableOpacity onPress={() => setSelected(null)} style={styles.closeBtn}>
                <X size={16} color={MUTED} />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalService}>{selected?.service}</Text>
            <Text style={styles.modalMeta}>{selected?.date} · {selected?.tech}</Text>

            <View style={styles.modalDivider} />

            <Text style={styles.itemsTitle}>Line Items</Text>
            {selected?.items.map((item, i) => (
              <View key={i} style={styles.lineRow}>
                <Text style={styles.lineDesc}>{item.desc}</Text>
                <Text style={[styles.lineCost, item.cost < 0 && { color: "#34d399" }]}>
                  {item.cost < 0 ? `-$${Math.abs(item.cost)}` : `$${item.cost}`}
                </Text>
              </View>
            ))}

            <View style={styles.modalDivider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Charged</Text>
              <Text style={styles.totalValue}>${selected?.amount}</Text>
            </View>

            {selected?.status === "pending" ? (
              <TouchableOpacity style={styles.payBtn} activeOpacity={0.85}>
                <Text style={styles.payBtnText}>Pay ${selected.amount} Now</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.paidBadge}>
                <CheckCircle2 size={14} color="#34d399" />
                <Text style={styles.paidBadgeText}>Paid in Full</Text>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  scroll: { flex: 1, backgroundColor: BG },
  content: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 32 },
  header: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 20 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: TEXT, letterSpacing: -0.5 },
  summaryRow: { flexDirection: "row", gap: 10, marginBottom: 24 },
  summaryCard: { flex: 1, backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 14, padding: 14, alignItems: "center", gap: 5 },
  summaryValue: { fontSize: 18, fontWeight: "800", color: "#34d399", letterSpacing: -0.5 },
  summaryLabel: { fontSize: 9, color: MUTED, fontWeight: "600" },
  sectionTitle: { fontSize: 11, fontWeight: "800", color: MUTED, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10 },
  invoiceList: { gap: 10 },
  invoiceCard: { backgroundColor: CARD, borderWidth: 1, borderColor: BORDER, borderRadius: 14, padding: 16 },
  invoiceTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 6 },
  invoiceId: { fontSize: 10, fontFamily: "monospace", color: MUTED, fontWeight: "600" },
  statusBadge: { borderRadius: 6, borderWidth: 1, paddingHorizontal: 8, paddingVertical: 3 },
  statusText: { fontSize: 9, fontWeight: "800", textTransform: "uppercase", letterSpacing: 0.5 },
  invoiceService: { fontSize: 13, fontWeight: "700", color: TEXT, marginBottom: 8, lineHeight: 18 },
  invoiceBottom: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  invoiceDate: { fontSize: 10, color: MUTED },
  invoiceAmountRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  invoiceAmount: { fontSize: 15, fontWeight: "800", color: ACCENT },
  modalOverlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.7)", justifyContent: "flex-end" },
  modalSheet: { backgroundColor: "#0e1420", borderTopLeftRadius: 24, borderTopRightRadius: 24, borderWidth: 1, borderColor: BORDER, padding: 24, paddingBottom: 40 },
  modalHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 12 },
  modalTitle: { fontSize: 12, fontFamily: "monospace", color: MUTED, fontWeight: "600" },
  closeBtn: { width: 32, height: 32, borderRadius: 8, backgroundColor: CARD, alignItems: "center", justifyContent: "center" },
  modalService: { fontSize: 16, fontWeight: "800", color: TEXT, marginBottom: 4 },
  modalMeta: { fontSize: 11, color: MUTED, marginBottom: 16 },
  modalDivider: { height: 1, backgroundColor: BORDER, marginVertical: 16 },
  itemsTitle: { fontSize: 10, fontWeight: "800", color: MUTED, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10 },
  lineRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  lineDesc: { fontSize: 12, color: TEXT, flex: 1 },
  lineCost: { fontSize: 12, fontWeight: "700", color: TEXT },
  totalRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  totalLabel: { fontSize: 14, fontWeight: "700", color: TEXT },
  totalValue: { fontSize: 20, fontWeight: "800", color: ACCENT },
  payBtn: { marginTop: 20, backgroundColor: ACCENT, borderRadius: 14, paddingVertical: 16, alignItems: "center" },
  payBtnText: { fontSize: 14, fontWeight: "800", color: "#07090f" },
  paidBadge: { marginTop: 20, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, backgroundColor: "rgba(52,211,153,0.08)", borderWidth: 1, borderColor: "rgba(52,211,153,0.2)", borderRadius: 12, padding: 14 },
  paidBadgeText: { fontSize: 13, fontWeight: "700", color: "#34d399" },
});
