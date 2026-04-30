import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome5 } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { GlobalStyles, Spacing } from '../constants/Styles';

export default function Header() {
  const router = useRouter();

  return (
    <View style={[styles.container, GlobalStyles.headerShadow]}>
      <View>
        <Text style={styles.title}>VISURA</Text>
        <Text style={styles.subtitle}>INTELLIGENT AI VISUAL DIAGNOSIS SYSTEM  </Text>
      </View>
      <TouchableOpacity
        style={styles.historyButton}
        onPress={() => router.push('/history')}
        activeOpacity={0.7}
      >
        <FontAwesome5 name="history" size={20} color={Colors.primary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.large,
    paddingTop: 55, // Safe area top
    paddingBottom: Spacing.standard,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: Spacing.small,
    zIndex: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: Colors.primary,
    letterSpacing: 1.5,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 4,
    fontWeight: '600',
  },
  historyButton: {
    padding: 12,
    backgroundColor: Colors.background,
    borderRadius: 50,
  },
});
