import { Tabs } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { OneDollarStatsProvider } from "../lib/analytics";
import { Home, CalendarPlus, MessageCircle, FileText, Bell } from "lucide-react-native";
import appJson from "../app.json";

const queryClient = new QueryClient();
const applicationId = appJson.expo.extra.applicationId ?? "";
const hostname = applicationId ? `${applicationId}-mobile` : "localhost";

const NAV_BG = "#0a0e1a";
const ACCENT = "#38bdf8";
const MUTED = "#334155";

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <OneDollarStatsProvider
        config={{
          hostname,
          collectorUrl: "https://r.lilstts.com/events",
          devmode: true,
        }}
      >
        <SafeAreaProvider>
          <QueryClientProvider client={queryClient}>
            <Tabs
              screenOptions={{
                headerShown: false,
                tabBarStyle: {
                  backgroundColor: NAV_BG,
                  borderTopColor: "rgba(56,189,248,0.12)",
                  borderTopWidth: 1,
                  height: 72,
                  paddingBottom: 12,
                  paddingTop: 8,
                },
                tabBarActiveTintColor: ACCENT,
                tabBarInactiveTintColor: MUTED,
                tabBarLabelStyle: {
                  fontSize: 10,
                  fontWeight: "700",
                  letterSpacing: 0.3,
                  marginTop: 2,
                },
              }}
            >
              <Tabs.Screen
                name="index"
                options={{
                  title: "Home",
                  tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
                }}
              />
              <Tabs.Screen
                name="book"
                options={{
                  title: "Book",
                  tabBarIcon: ({ color, size }) => <CalendarPlus size={size} color={color} />,
                }}
              />
              <Tabs.Screen
                name="chat"
                options={{
                  title: "Chat",
                  tabBarIcon: ({ color, size }) => <MessageCircle size={size} color={color} />,
                  tabBarBadge: 1,
                }}
              />
              <Tabs.Screen
                name="invoices"
                options={{
                  title: "Invoices",
                  tabBarIcon: ({ color, size }) => <FileText size={size} color={color} />,
                }}
              />
              <Tabs.Screen
                name="reminders"
                options={{
                  title: "Reminders",
                  tabBarIcon: ({ color, size }) => <Bell size={size} color={color} />,
                }}
              />
            </Tabs>
          </QueryClientProvider>
        </SafeAreaProvider>
      </OneDollarStatsProvider>
    </ErrorBoundary>
  );
}
