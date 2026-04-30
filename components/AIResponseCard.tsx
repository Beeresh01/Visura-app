import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { GlobalStyles } from '../constants/Styles';

interface AIResponseCardProps {
  condition: string;
  confidence: number;
  steps: string;
}

export default function AIResponseCard({ condition, confidence, steps }: AIResponseCardProps) {
  // Confidence color logic
  let confidenceColor = Colors.success;
  let confidenceText = 'High';
  let showWarning = false;

  if (confidence < 0.3) {
    confidenceColor = Colors.danger;
    confidenceText = 'Low';
    showWarning = true;
  } else if (confidence <= 0.6) {
    confidenceColor = Colors.warning;
    confidenceText = 'Medium';
  }

  // Parse steps (assuming numbered list like "1. Step one\n2. Step two")
  const stepsList = steps.split('\n').filter(step => step.trim().length > 0);

  return (
    <View style={[styles.card, GlobalStyles.cardShadow]}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <FontAwesome5 name="heartbeat" size={24} color={Colors.primary} />
        </View>
        <View style={styles.titleContainer}>
          <Text style={styles.titleLabel}>DETECTED CONDITION</Text>
          <Text style={styles.conditionText}>{condition.replace(/_/g, ' ')}</Text>
        </View>
      </View>

      <View style={styles.confidenceRow}>
        <Text style={styles.confidenceLabel}>AI Confidence:</Text>
        <View style={[styles.badge, { backgroundColor: confidenceColor + '20' }]}>
          <Text style={[styles.badgeText, { color: confidenceColor }]}>
            {confidenceText} ({(confidence * 100).toFixed(0)}%)
          </Text>
        </View>
      </View>

      {showWarning && (
        <View style={styles.warningBox}>
          <FontAwesome5 name="exclamation-triangle" size={16} color={Colors.danger} />
          <Text style={styles.warningText}>
            Low confidence detection. Please rely on professional medical judgment.
          </Text>
        </View>
      )}

      <View style={styles.divider} />

      <Text style={styles.stepsTitle}>FIRST-AID PROTOCOL</Text>
      <View style={styles.stepsContainer}>
        {stepsList.map((step, index) => {
          // If the step already starts with a number, don't add our own bullet
          const hasNumber = /^\d+\./.test(step);
          return (
            <View key={index} style={styles.stepItem}>
              {!hasNumber && <View style={styles.bullet} />}
              <Text style={styles.stepText}>{step}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    marginVertical: 10,
    width: '100%',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  titleContainer: {
    flex: 1,
  },
  titleLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: Colors.textMuted,
    letterSpacing: 1,
    marginBottom: 4,
  },
  conditionText: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
  },
  confidenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  confidenceLabel: {
    fontSize: 14,
    color: Colors.textMuted,
    marginRight: 10,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: Colors.danger + '10',
    padding: 12,
    borderRadius: 8,
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  warningText: {
    color: Colors.danger,
    fontSize: 13,
    marginLeft: 8,
    flex: 1,
    lineHeight: 18,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginBottom: 15,
  },
  stepsTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.textMuted,
    letterSpacing: 1,
    marginBottom: 10,
  },
  stepsContainer: {
    gap: 8,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
    marginTop: 8,
    marginRight: 10,
  },
  stepText: {
    fontSize: 15,
    color: Colors.text,
    lineHeight: 24,
    flex: 1,
  },
});
