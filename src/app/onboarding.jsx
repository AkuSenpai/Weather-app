import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  useFonts,
  InstrumentSans_400Regular,
  InstrumentSans_600SemiBold,
} from "@expo-google-fonts/instrument-sans";
import { Poppins_500Medium } from "@expo-google-fonts/poppins";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { useTheme } from "@/utils/useTheme";

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [fontsLoaded] = useFonts({
    InstrumentSans_400Regular,
    InstrumentSans_600SemiBold,
    Poppins_500Medium,
  });

  useEffect(() => {
    if (fontsLoaded) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }
  }, [fontsLoaded]);

  const handleGetStarted = () => {
    router.push("/(tabs)");
  };

  if (!fontsLoaded) {
    return null;
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      flex: 1,
      justifyContent: "space-between",
      paddingHorizontal: "5%",
    },
    brandStrip: {
      flexDirection: "row",
      alignItems: "center",
      paddingTop: 8,
      paddingBottom: 8,
      gap: 12,
    },
    logo: {
      height: 24,
      width: 24,
    },
    brandText: {
      fontFamily: "InstrumentSans_600SemiBold",
      fontSize: 24,
      color: theme.textPrimary,
    },
    heroSection: {
      flex: 1,
      justifyContent: "center",
      maxWidth: "100%",
      marginTop: -50,
    },
    headline: {
      fontFamily: "InstrumentSans_600SemiBold",
      fontSize: 42,
      color: theme.textPrimary,
      lineHeight: 50,
      marginBottom: 24,
      maxWidth: "90%",
    },
    bodyText: {
      fontFamily: "InstrumentSans_400Regular",
      fontSize: 15,
      color: theme.textSecondary,
      lineHeight: 21,
      maxWidth: "90%",
    },
    ctaButton: {
      backgroundColor: theme.accentSecondary,
      borderRadius: 999,
      paddingVertical: 16,
      paddingHorizontal: 32,
      alignItems: "center",
      marginBottom: 24,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: theme.isDark ? 0.3 : 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    ctaText: {
      fontFamily: "Poppins_500Medium",
      fontSize: 16,
      color: "#FFFFFF",
    },
  });

  return (
    <View style={styles.container}>
      <StatusBar style={theme.statusBarStyle} />

      {/* Background Image */}
      <Image
        source={{
          uri: "https://images.pexels.com/photos/32950254/pexels-photo-32950254.jpeg",
        }}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        transition={100}
      />

      {/* Overlay - darker for dark mode */}
      <LinearGradient
        colors={
          theme.isDark
            ? ["rgba(0, 0, 0, 0.6)", "rgba(0, 0, 0, 0.6)"]
            : ["rgba(232, 221, 212, 0.15)", "rgba(232, 221, 212, 0.15)"]
        }
        style={StyleSheet.absoluteFill}
      />

      {/* Main Content */}
      <View
        style={[
          styles.content,
          { paddingTop: insets.top, paddingBottom: insets.bottom },
        ]}
      >
        {/* Brand Strip */}
        <View style={styles.brandStrip}>
          <Image
            source={{
              uri: "https://raw.createusercontent.com/38cdce7e-8194-4b94-913b-7abebd18997c/-/format/png/image.png",
            }}
            style={styles.logo}
            contentFit="contain"
          />
          <Text style={styles.brandText}>WeatherSense</Text>
        </View>

        {/* Hero Copy Block */}
        <Animated.View style={[styles.heroSection, { opacity: fadeAnim }]}>
          <Text style={styles.headline}>
            Accurate{"\n"}Forecasts at{"\n"}Your Fingertips
          </Text>

          <Text style={styles.bodyText}>
            Get real-time weather updates to plan your day with confidence. Know
            what to expect with detailed weather reports, wherever you are.
          </Text>
        </Animated.View>

        {/* CTA Button */}
        <TouchableOpacity
          style={styles.ctaButton}
          onPress={handleGetStarted}
          activeOpacity={0.8}
        >
          <Text style={styles.ctaText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}