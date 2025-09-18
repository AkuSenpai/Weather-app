import { View, Text, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";
import { Newspaper, Cloud } from "lucide-react-native";
import { useTheme } from "@/utils/useTheme";

export default function NewsScreen() {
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
      right: -14,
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
        <Text style={styles.headerTitle}>Weather News</Text>
      </View>

      {/* Empty State */}
      <View style={styles.emptyState}>
        <View style={styles.iconContainer}>
          <Newspaper size={48} color={theme.accent} />
          <Cloud size={30} color="#B1B6BC" style={styles.weatherIcon} />
        </View>

        <Text style={styles.emptyTitle}>Weather News Coming Soon</Text>

        <Text style={styles.emptyDescription}>
          We're working on bringing you the latest weather news, severe weather
          alerts, and climate updates from trusted meteorological sources
          around the world.
        </Text>

        <View style={styles.featureList}>
          <View style={styles.featureItem}>
            <Text style={styles.featureBullet}>•</Text>
            <Text style={styles.featureText}>Breaking weather alerts</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureBullet}>•</Text>
            <Text style={styles.featureText}>Severe weather warnings</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureBullet}>•</Text>
            <Text style={styles.featureText}>Climate change updates</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureBullet}>•</Text>
            <Text style={styles.featureText}>Local weather stories</Text>
          </View>
        </View>
      </View>
    </View>
  );
}