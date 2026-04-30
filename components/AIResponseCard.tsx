import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { GlobalStyles, Spacing } from '../constants/Styles';

interface AIResponseCardProps {
  condition: string;
  confidence: number;
  steps: string;
  onStartTreatment?: () => void;
}

export default function AIResponseCard({ condition, confidence, steps, onStartTreatment }: AIResponseCardProps) {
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
        <View style={[styles.badge, { backgroundColor: confidenceColor + '15' }]}>
          <View style={[styles.badgeDot, { backgroundColor: confidenceColor }]} />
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

      {onStartTreatment && (
        <TouchableOpacity style={styles.startTreatmentButton} onPress={onStartTreatment}>
          <Text style={styles.startTreatmentText}>Start Treatment</Text>
          <FontAwesome5 name="arrow-right" size={14} color={Colors.card} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 24,
    padding: Spacing.large,
    marginVertical: Spacing.small,
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.standard,
  },
  iconContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.standard,
  },
  titleContainer: {
    flex: 1,
  },
  titleLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: Colors.textMuted,
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  conditionText: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.text,
  },
  confidenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.standard,
  },
  confidenceLabel: {
    fontSize: 14,
    color: Colors.textMuted,
    marginRight: 10,
    fontWeight: '600',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16, // pill style
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: Colors.danger + '10',
    padding: 14,
    borderRadius: 12,
    alignItems: 'flex-start',
    marginBottom: Spacing.standard,
  },
  warningText: {
    color: Colors.danger,
    fontSize: 13,
    marginLeft: 10,
    flex: 1,
    lineHeight: 18,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.standard,
  },
  stepsTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.textMuted,
    letterSpacing: 1.5,
    marginBottom: Spacing.standard,
  },
  stepsContainer: {
    gap: 12,
    marginBottom: Spacing.large,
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
    marginRight: 12,
  },
  stepText: {
    fontSize: 16,
    color: Colors.text,
    lineHeight: 24,
    flex: 1,
  },
  startTreatmentButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 30, // pill style
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
    marginTop: Spacing.small,
  },
  startTreatmentText: {
    color: Colors.card,
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
  },
});
