import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from "@expo-google-fonts/inter";
import { Cloud, CloudRain, Sun, Droplet } from "lucide-react-native";
import { useState } from "react";
import { useTheme } from "@/utils/useTheme";

export default function HourlyScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState("List");
  const [showHeaderBorder, setShowHeaderBorder] = useState(false);

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const hourlyData = [
    {
      time: "1 PM",
      temp: 25,
      realFeel: 25,
      humidity: 48,
      icon: "partly-sunny",
    },
    {
      time: "2 PM",
      temp: 24,
      realFeel: 24,
      humidity: 42,
      icon: "partly-sunny",
    },
    { time: "3 PM", temp: 23, realFeel: 23, humidity: 43, icon: "cloudy" },
    { time: "4 PM", temp: 22, realFeel: 22, humidity: 48, icon: "cloudy" },
    { time: "5 PM", temp: 20, realFeel: 20, humidity: 53, icon: "cloudy" },
    { time: "6 PM", temp: 19, realFeel: 19, humidity: 52, icon: "rainy" },
    { time: "7 PM", temp: 18, realFeel: 18, humidity: 48, icon: "rainy" },
    { time: "8 PM", temp: 17, realFeel: 17, humidity: 58, icon: "rainy" },
  ];

  const getWeatherIcon = (iconType) => {
    switch (iconType) {
      case "partly-sunny":
        return <Sun size={24} color="#F6B81D" />;
      case "cloudy":
        return <Cloud size={24} color="#B1B6BC" />;
      case "rainy":
        return <CloudRain size={24} color="#B1B6BC" />;
      default:
        return <Cloud size={24} color="#B1B6BC" />;
    }
  };

  const handleScroll = (event) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    setShowHeaderBorder(scrollY > 10);
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    fixedHeader: {
      backgroundColor: theme.background,
      paddingBottom: 24,
      zIndex: 10,
    },
    headerWithBorder: {
      borderBottomWidth: 1,
      borderBottomColor: theme.border,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 8,
    },
    dayTitle: {
      fontFamily: "Inter_500Medium",
      fontSize: 34,
      color: theme.textPrimary,
    },
    unitButton: {
      paddingHorizontal: 16,
      paddingVertical: 8,
    },
    unitText: {
      fontFamily: "Inter_400Regular",
      fontSize: 14,
      color: theme.textTertiary,
    },
    segmentedContainer: {
      paddingHorizontal: 20,
      alignItems: "center",
    },
    segmentedBackground: {
      flexDirection: "row",
      backgroundColor: theme.toggleBackground,
      borderRadius: 999,
      padding: 4,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: theme.isDark ? 0.3 : 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    segmentButton: {
      flex: 1,
      paddingHorizontal: 40,
      paddingVertical: 12,
      alignItems: "center",
      borderRadius: 999,
      minWidth: 80,
    },
    segmentButtonActive: {
      backgroundColor: theme.toggleActive,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: theme.isDark ? 0.3 : 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    segmentText: {
      fontFamily: "Inter_600SemiBold",
      fontSize: 15,
      color: theme.textTertiary,
    },
    segmentTextActive: {
      color: theme.textPrimary,
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: 20,
    },
    hourlyRow: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 16,
      paddingHorizontal: 24,
      minHeight: 56,
    },
    hourlyRowAlternate: {
      backgroundColor: theme.cardBackgroundAlternate,
    },
    timeText: {
      fontFamily: "Inter_400Regular",
      fontSize: 16,
      color: theme.textSecondary,
      width: 60,
      textAlign: "left",
    },
    iconContainer: {
      width: 40,
      alignItems: "center",
      marginHorizontal: 8,
    },
    tempText: {
      fontFamily: "Inter_500Medium",
      fontSize: 18,
      color: theme.textPrimary,
      width: 50,
      textAlign: "left",
    },
    realFeelText: {
      fontFamily: "Inter_400Regular",
      fontSize: 14,
      color: theme.textSecondary,
      flex: 1,
      marginLeft: 12,
    },
    humidityContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    humidityText: {
      fontFamily: "Inter_400Regular",
      fontSize: 14,
      color: theme.textSecondary,
    },
    divider: {
      height: 1,
      backgroundColor: theme.divider,
      marginLeft: 0,
    },
  });

  return (
    <View style={styles.container}>
      <StatusBar style={theme.statusBarStyle} />

      {/* Fixed Header */}
      <View
        style={[
          styles.fixedHeader,
          { paddingTop: insets.top },
          showHeaderBorder && styles.headerWithBorder,
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.dayTitle}>Wednesday</Text>
          <TouchableOpacity style={styles.unitButton}>
            <Text style={styles.unitText}>°F</Text>
          </TouchableOpacity>
        </View>

        {/* Segmented Control */}
        <View style={styles.segmentedContainer}>
          <View style={styles.segmentedBackground}>
            <TouchableOpacity
              style={[
                styles.segmentButton,
                activeTab === "Graph" && styles.segmentButtonActive,
              ]}
              onPress={() => setActiveTab("Graph")}
            >
              <Text
                style={[
                  styles.segmentText,
                  activeTab === "Graph" && styles.segmentTextActive,
                ]}
              >
                Graph
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.segmentButton,
                activeTab === "List" && styles.segmentButtonActive,
              ]}
              onPress={() => setActiveTab("List")}
            >
              <Text
                style={[
                  styles.segmentText,
                  activeTab === "List" && styles.segmentTextActive,
                ]}
              >
                List
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Hourly List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 100 },
        ]}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {hourlyData.map((item, index) => (
          <View key={index}>
            <View
              style={[
                styles.hourlyRow,
                index % 2 === 0 && styles.hourlyRowAlternate,
              ]}
            >
              <Text style={styles.timeText}>{item.time}</Text>
              <View style={styles.iconContainer}>
                {getWeatherIcon(item.icon)}
              </View>
              <Text style={styles.tempText}>{item.temp}°</Text>
              <Text style={styles.realFeelText}>RealFeel {item.realFeel}°</Text>
              <View style={styles.humidityContainer}>
                <Droplet size={16} color={theme.textTertiary} />
                <Text style={styles.humidityText}>{item.humidity}%</Text>
              </View>
            </View>
            {index < hourlyData.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}