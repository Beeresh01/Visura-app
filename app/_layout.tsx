import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, Platform, StyleSheet } from 'react-native';
import 'react-native-reanimated';
import { Colors } from '../constants/Colors';

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <View style={styles.webContainer}>
        <View style={styles.appContainer}>
          <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="history" options={{ presentation: 'modal', title: 'Case History' }} />
          </Stack>
        </View>
      </View>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  webContainer: {
    flex: 1,
    backgroundColor: Platform.OS === 'web' ? '#F1F5F9' : undefined,
    alignItems: Platform.OS === 'web' ? 'center' : undefined,
    justifyContent: Platform.OS === 'web' ? 'center' : undefined,
  },
  appContainer: {
    flex: 1,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 480 : '100%',
    backgroundColor: Colors.background,
    overflow: 'hidden',
    shadowColor: Platform.OS === 'web' ? '#000' : 'transparent',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 30,
    elevation: 0,
  },
});
