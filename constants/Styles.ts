import { StyleSheet } from 'react-native';
import { Colors } from './Colors';

export const Spacing = {
  small: 8,
  standard: 16,
  large: 24,
};

export const GlobalStyles = StyleSheet.create({
  cardShadow: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 4,
  },
  headerShadow: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 3,
  },
  floatingShadow: {
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.1,
    shadowRadius: 32,
    elevation: 6,
  },
  borderRadius: {
    borderRadius: 16,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
