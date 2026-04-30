import { StyleSheet } from 'react-native';
import { Colors } from './Colors';

export const Spacing = {
  small: 8,
  standard: 16,
  large: 24,
};

export const GlobalStyles = StyleSheet.create({
  cardShadow: {
    shadowColor: '#64748B', // Slate gray shadow
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
  },
  headerShadow: {
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 4,
  },
  floatingShadow: {
    shadowColor: '#64748B',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 12,
  },
  glowPrimary: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 10,
  },
  borderRadius: {
    borderRadius: 16,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});

