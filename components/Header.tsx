import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome5 } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { GlobalStyles } from '../constants/Styles';

export default function Header() {
  const router = useRouter();

  return (
    <View style={[styles.container, GlobalStyles.headerShadow]}>
      <View>
        <Text style={styles.title}>VISURA</Text>
        <Text style={styles.subtitle}>AI Assistant for First Responders</Text>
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
    paddingHorizontal: 20,
    paddingTop: 50, // Safe area top
    paddingBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.primary,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
    fontWeight: '500',
  },
  historyButton: {
    padding: 10,
    backgroundColor: Colors.background,
    borderRadius: 50,
  },
});
