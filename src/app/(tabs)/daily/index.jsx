import { View, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";
import { Calendar, CloudRain } from "lucide-react-native";
import { useTheme } from "@/utils/useTheme";

export default function DailyScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    header: {
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 16,
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
      backgroundColor: theme.background,
    },
    headerTitle: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 28,
      color: theme.textPrimary,
      textAlign: "center",
    },
    emptyState: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingHorizontal: 40,
    },
    iconContainer: {
      position: "relative",
      marginBottom: 32,
      alignItems: "center",
      justifyContent: "center",
    },
    weatherIcon: {
      position: "absolute",
      top: -8,
      right: -16,
    },
    emptyTitle: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 22,
      color: theme.textPrimary,
      textAlign: "center",
      marginBottom: 16,
    },
    emptyDescription: {
      fontFamily: "Inter_400Regular",
      fontSize: 16,
      color: theme.textSecondary,
      textAlign: "center",
      lineHeight: 24,
      marginBottom: 32,
    },
    featureList: {
      alignSelf: "stretch",
      backgroundColor: theme.cardBackgroundAlternate,
      borderRadius: 16,
      padding: 20,
      borderWidth: 1,
      borderColor: theme.divider,
    },
    featureItem: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 12,
    },
    featureBullet: {
      fontFamily: "Inter_500Medium",
      fontSize: 16,
      color: theme.accent,
      marginRight: 12,
    },
    featureText: {
      fontFamily: "Inter_400Regular",
      fontSize: 15,
      color: theme.textSecondary,
      flex: 1,
    },
  });

  return (
    <View style={styles.container}>
      <StatusBar style={theme.statusBarStyle} />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <Text style={styles.headerTitle}>Daily Forecast</Text>
      </View>

      {/* Empty State */}
      <View style={styles.emptyState}>
        <View style={styles.iconContainer}>
          <Calendar size={48} color={theme.accent} />
          <CloudRain size={32} color="#B1B6BC" style={styles.weatherIcon} />
        </View>

        <Text style={styles.emptyTitle}>14-Day Forecast Coming Soon</Text>

        <Text style={styles.emptyDescription}>
          We're working on bringing you detailed daily forecasts with
          temperature highs and lows, precipitation chances, and weather
          conditions for the next two weeks.
        </Text>

        <View style={styles.featureList}>
          <View style={styles.featureItem}>
            <Text style={styles.featureBullet}>•</Text>
            <Text style={styles.featureText}>Extended 14-day forecasts</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureBullet}>•</Text>
            <Text style={styles.featureText}>
              Daily high and low temperatures
            </Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureBullet}>•</Text>
            <Text style={styles.featureText}>Precipitation probability</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureBullet}>•</Text>
            <Text style={styles.featureText}>Weather condition summaries</Text>
          </View>
        </View>
      </View>
    </View>
  );
}