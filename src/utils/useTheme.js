import { useColorScheme } from 'react-native';

export function useTheme() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const theme = {
    // Base colors
    background: isDark ? '#121212' : '#FBFAF7',
    surface: isDark ? '#1E1E1E' : '#FFFFFF',
    surfaceElevated: isDark ? '#262626' : '#F8F4EF',
    
    // Text colors
    textPrimary: isDark ? 'rgba(255, 255, 255, 0.87)' : '#202020',
    textSecondary: isDark ? 'rgba(255, 255, 255, 0.60)' : '#666666',
    textTertiary: isDark ? 'rgba(255, 255, 255, 0.38)' : '#999999',
    
    // Brand colors (adjusted for dark mode)
    accent: isDark ? '#D4A888' : '#C6A58C',
    accentSecondary: isDark ? '#C8956E' : '#B2775E',
    
    // Borders and dividers
    border: isDark ? '#333333' : '#ECEAE7',
    divider: isDark ? '#2A2A2A' : '#F0EDE7',
    
    // Status bar
    statusBarStyle: isDark ? 'light' : 'dark',
    
    // Special surfaces
    cardBackground: isDark ? '#1E1E1E' : '#FFFFFF',
    cardBackgroundAlternate: isDark ? '#2A2A2A' : '#FFFCF8',
    
    // Tab bar
    tabBarBackground: isDark ? '#1A1A1A' : '#F8F4EF',
    tabBarActive: isDark ? 'rgba(255, 255, 255, 0.87)' : '#1A1A1A',
    tabBarInactive: isDark ? 'rgba(255, 255, 255, 0.38)' : '#999999',
    
    // Toggle/button states
    toggleBackground: isDark ? '#333333' : '#FAF8F4',
    toggleActive: isDark ? '#2A2A2A' : '#FFFFFF',
    
    // Weather specific
    weatherIcons: isDark ? 'rgba(255, 255, 255, 0.60)' : '#999999',
    
    // Utility
    isDark,
  };
  
  return theme;
}