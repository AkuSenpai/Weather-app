import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  useFonts,
  Roboto_300Light,
  Roboto_400Regular,
  Roboto_500Medium,
  Roboto_700Bold,
} from "@expo-google-fonts/roboto";
import { Poppins_600SemiBold } from "@expo-google-fonts/poppins";
import { Cloud, Bell, ChevronDown, Droplet } from "lucide-react-native";
import { useState } from "react";
import { router } from "expo-router";
import { useTheme } from "@/utils/useTheme";

export default function WeatherHome() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState("Today");
  const [showHeaderBorder, setShowHeaderBorder] = useState(false);

  const [fontsLoaded] = useFonts({
    Roboto_300Light,
    Roboto_400Regular,
    Roboto_500Medium,
    Roboto_700Bold,
    Poppins_600SemiBold,
  });

  if (!fontsLoaded) {
    return null;
  }

  const hourlyData = [
    { time: "Morning", temp: 26, icon: "partly-sunny", humidity: 32 },
    { time: "Afternoon", temp: 32, icon: "sunny", humidity: 28 },
    { time: "Evening", temp: 29, icon: "cloudy", humidity: 45 },
    { time: "Overnight", temp: 22, icon: "cloudy-night", humidity: 55 },
  ];

  const detailsData = [
    { label: "Temperature", value: "26°" },
    { label: "RealFeel", value: "29°" },
    { label: "UV Index", value: "6 High" },
    { label: "Wind", value: "15 km/h" },
    { label: "Humidity", value: "32%" },
    { label: "Pressure", value: "1013 mb" },
    { label: "Visibility", value: "16 km" },
  ];

  const handleScroll = (event) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    setShowHeaderBorder(scrollY > 10);
  };

  const handleTabPress = (tab) => {
    setActiveTab(tab);

    // Navigate to appropriate tab screen
    switch (tab) {
      case "Hourly":
        router.push("/(tabs)/hourly");
        break;
      case "Daily":
        router.push("/(tabs)/daily");
        break;
      case "Today":
      default:
        // Already on home screen
        break;
    }
  };

  const styles = StyleSheet.create({
    fixedHeader: {
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 20,
      zIndex: 10,
    },
    headerWithBorder: {
      borderBottomWidth: 1,
      borderBottomColor: "rgba(255, 255, 255, 0.2)",
      backgroundColor: "rgba(0, 0, 0, 0.1)",
    },
    topBar: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 30,
    },
    locationPill: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "rgba(74, 65, 56, 0.25)",
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
      gap: 8,
    },
    locationText: {
      fontFamily: "Roboto_500Medium",
      color: "white",
      fontSize: 16,
    },
    notificationButton: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: "rgba(74, 65, 56, 0.25)",
      justifyContent: "center",
      alignItems: "center",
    },
    weatherHeader: {
      alignItems: "flex-start",
    },
    greeting: {
      fontFamily: "Roboto_400Regular",
      fontSize: 14,
      color: "rgba(255, 255, 255, 0.9)",
      marginBottom: 8,
    },
    mainTemp: {
      fontFamily: "Roboto_700Bold",
      fontSize: 40,
      color: "white",
      lineHeight: 42,
      marginBottom: 8,
    },
    feelsLike: {
      fontFamily: "Roboto_400Regular",
      fontSize: 14,
      color: "rgba(255, 255, 255, 0.8)",
      marginBottom: 4,
    },
    dayNight: {
      fontFamily: "Roboto_400Regular",
      fontSize: 14,
      color: "rgba(255, 255, 255, 0.8)",
    },
    mainCard: {
      backgroundColor: theme.cardBackground,
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      paddingTop: 24,
      paddingHorizontal: 20,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: -2 },
      shadowOpacity: theme.isDark ? 0.3 : 0.04,
      shadowRadius: 3,
      elevation: 3,
      flex: 1,
      minHeight: "100%",
    },
    summarySection: {
      marginBottom: 24,
    },
    summaryText: {
      fontFamily: "Roboto_300Light",
      fontSize: 14,
      color: theme.textSecondary,
      lineHeight: 20,
    },
    toggleContainer: {
      alignItems: "center",
      marginBottom: 24,
    },
    toggleBackground: {
      backgroundColor: theme.toggleBackground,
      borderRadius: 20,
      padding: 4,
      flexDirection: "row",
    },
    toggleButton: {
      paddingHorizontal: 24,
      paddingVertical: 8,
      borderRadius: 16,
      minWidth: 80,
      alignItems: "center",
    },
    toggleButtonActive: {
      backgroundColor: theme.toggleActive,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: theme.isDark ? 0.3 : 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    toggleText: {
      fontFamily: "Roboto_400Regular",
      fontSize: 15,
      color: theme.textTertiary,
    },
    toggleTextActive: {
      fontFamily: "Roboto_700Bold",
      color: theme.textPrimary,
    },
    hourlySection: {
      marginBottom: 24,
    },
    hourlyGrid: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: 8,
    },
    hourlyColumn: {
      alignItems: "center",
      flex: 1,
    },
    hourlyTime: {
      fontFamily: "Roboto_500Medium",
      fontSize: 14,
      color: theme.textTertiary,
      marginBottom: 8,
    },
    hourlyTemp: {
      fontFamily: "Roboto_700Bold",
      fontSize: 20,
      color: theme.textPrimary,
      marginBottom: 12,
    },
    hourlyIcon: {
      marginBottom: 8,
    },
    humidityRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
    },
    humidityText: {
      fontFamily: "Roboto_400Regular",
      fontSize: 13,
      color: theme.textTertiary,
    },
    trendLine: {
      height: 2,
      backgroundColor: theme.accent,
      borderRadius: 1,
      marginTop: 16,
      marginHorizontal: 20,
    },
    detailsCard: {
      backgroundColor: theme.cardBackgroundAlternate,
      borderRadius: 16,
      padding: 16,
    },
    detailsHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: theme.divider,
    },
    detailsTitle: {
      fontFamily: "Roboto_500Medium",
      fontSize: 16,
      color: theme.textPrimary,
    },
    detailsLink: {
      fontFamily: "Roboto_400Regular",
      fontSize: 13,
      color: theme.accentSecondary,
    },
    detailsList: {
      gap: 0,
    },
    detailRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 12,
    },
    detailLabel: {
      fontFamily: "Roboto_400Regular",
      fontSize: 15,
      color: theme.textSecondary,
    },
    detailValue: {
      fontFamily: "Roboto_700Bold",
      fontSize: 15,
      color: theme.textPrimary,
    },
    divider: {
      height: 1,
      backgroundColor: theme.divider,
      marginHorizontal: 0,
    },
  });

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="light" />

      {/* Background Image */}
      <Image
        source={{
          uri: "https://images.pexels.com/photos/32983310/pexels-photo-32983310.jpeg",
        }}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={100}
      />

      {/* Gradient Overlay - adjusted for dark mode */}
      <LinearGradient
        colors={
          theme.isDark
            ? ["rgba(0, 0, 0, 0.4)", "rgba(0, 0, 0, 0.6)"]
            : ["rgba(248, 244, 239, 0.1)", "rgba(248, 244, 239, 0.3)"]
        }
        style={StyleSheet.absoluteFill}
      />

      {/* Fixed Header */}
      <View
        style={[
          styles.fixedHeader,
          { paddingTop: insets.top },
          showHeaderBorder && styles.headerWithBorder,
        ]}
      >
        <View style={styles.topBar}>
          <View style={styles.locationPill}>
            <Cloud size={16} color="white" />
            <Text style={styles.locationText}>Warsaw, PL</Text>
            <ChevronDown size={16} color="rgba(255, 255, 255, 0.8)" />
          </View>

          <TouchableOpacity style={styles.notificationButton}>
            <Bell size={18} color="white" />
          </TouchableOpacity>
        </View>

        {/* Greeting & Weather */}
        <View style={styles.weatherHeader}>
          <Text style={styles.greeting}>Good morning</Text>
          <Text style={styles.mainTemp}>It's 32° and cloudy</Text>
          <Text style={styles.feelsLike}>Feels like 29°</Text>
          <Text style={styles.dayNight}>Day 32° • Night 14°</Text>
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {/* Spacer to push content below weather header */}
        <View style={{ height: 100 }} />

        {/* Main Content Card */}
        <View style={styles.mainCard}>
          {/* Weather Summary */}
          <View style={styles.summarySection}>
            <Text style={styles.summaryText}>
              Today will be partly cloudy with a high of 32°C and a low of 14°C.
              Light winds from the southwest at 15 km/h. Good visibility with
              moderate humidity levels expected throughout the day.
            </Text>
          </View>

          {/* Forecast Toggle */}
          <View style={styles.toggleContainer}>
            <View style={styles.toggleBackground}>
              {["Today", "Hourly", "Daily"].map((tab) => (
                <TouchableOpacity
                  key={tab}
                  style={[
                    styles.toggleButton,
                    activeTab === tab && styles.toggleButtonActive,
                  ]}
                  onPress={() => handleTabPress(tab)}
                >
                  <Text
                    style={[
                      styles.toggleText,
                      activeTab === tab && styles.toggleTextActive,
                    ]}
                  >
                    {tab}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Hourly Forecast */}
          <View style={styles.hourlySection}>
            <View style={styles.hourlyGrid}>
              {hourlyData.map((item, index) => (
                <View key={index} style={styles.hourlyColumn}>
                  <Text style={styles.hourlyTime}>{item.time}</Text>
                  <Text style={styles.hourlyTemp}>{item.temp}°</Text>
                  <View style={styles.hourlyIcon}>
                    <Cloud size={22} color={theme.weatherIcons} />
                  </View>
                  <View style={styles.humidityRow}>
                    <Droplet size={12} color={theme.weatherIcons} />
                    <Text style={styles.humidityText}>{item.humidity}%</Text>
                  </View>
                </View>
              ))}
            </View>

            {/* Temperature trend line placeholder */}
            <View style={styles.trendLine} />
          </View>

          {/* Today Details */}
          <View style={styles.detailsCard}>
            <View style={styles.detailsHeader}>
              <Text style={styles.detailsTitle}>Today Details</Text>
              <TouchableOpacity>
                <Text style={styles.detailsLink}>See current conditions</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.detailsList}>
              {detailsData.map((item, index) => (
                <View key={index}>
                  <View style={styles.detailRow}>
                    <Text style={styles.detailLabel}>{item.label}</Text>
                    <Text style={styles.detailValue}>{item.value}</Text>
                  </View>
                  {index < detailsData.length - 1 && (
                    <View style={styles.divider} />
                  )}
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}