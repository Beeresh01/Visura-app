import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, SafeAreaView } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { GlobalStyles, Spacing } from '../constants/Styles';

interface TreatmentModeProps {
  steps: string[];
  condition: string;
  onClose: () => void;
  onSaveCase: () => void;
  onUploadImage: () => void;
  onResetSession?: () => void;
}

export default function TreatmentMode({ steps, condition, onClose, onSaveCase, onUploadImage, onResetSession }: TreatmentModeProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [stepDone, setStepDone] = useState(false);

  const parsedSteps = steps.filter(s => s.trim().length > 0);
  const isLastStep = currentStepIndex === parsedSteps.length - 1;
  const isCompleted = currentStepIndex >= parsedSteps.length;

  const handleMarkDone = () => {
    setStepDone(true);
  };

  const handleContinue = () => {
    if (stepDone) {
      setCurrentStepIndex(prev => prev + 1);
      setStepDone(false);
    }
  };

  if (isCompleted) {
    return (
      <SafeAreaView style={styles.overlay}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={onClose} style={styles.iconButton}>
            <FontAwesome5 name="times" size={20} color={Colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.completionContainer}>
          <View style={[styles.successIconBox, GlobalStyles.floatingShadow]}>
            <FontAwesome5 name="check" size={40} color={Colors.success} />
          </View>
          
          <Text style={styles.completionTitle}>Immediate care completed</Text>
          <Text style={styles.completionText}>
            You are temporarily stabilized. This does not replace professional medical care. 
            Please consult a doctor as soon as possible.
          </Text>

          <View style={styles.completionActions}>
            <TouchableOpacity 
              style={[styles.primaryButton, { marginBottom: Spacing.standard }]} 
              onPress={onUploadImage}
            >
              <FontAwesome5 name="camera" size={16} color={Colors.card} style={{ marginRight: 10 }} />
              <Text style={styles.primaryButtonText}>Upload Image to Confirm</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.secondaryButton, { marginBottom: Spacing.standard }]} 
              onPress={onSaveCase}
            >
              <Text style={styles.secondaryButtonText}>Save Case</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.tertiaryButton} 
              onPress={onResetSession || onClose}
            >
              <Text style={styles.tertiaryButtonText}>Start New Session</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const currentStepText = parsedSteps[currentStepIndex];
  // Remove leading numbers if present (e.g. "1. Step")
  const cleanStepText = currentStepText.replace(/^\d+\.\s*/, '');

  return (
    <SafeAreaView style={styles.overlay}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={onClose} style={styles.iconButton}>
          <FontAwesome5 name="times" size={20} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Guided Treatment</Text>
        <View style={{ width: 44 }} /> {/* balance */}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.progressContainer}>
          <Text style={styles.stepCounter}>Step {currentStepIndex + 1} of {parsedSteps.length}</Text>
          <View style={styles.dotsRow}>
            {parsedSteps.map((_, idx) => (
              <View 
                key={idx} 
                style={[
                  styles.dot, 
                  idx === currentStepIndex ? styles.dotActive : 
                  idx < currentStepIndex ? styles.dotCompleted : styles.dotInactive
                ]} 
              />
            ))}
          </View>
        </View>

        <View style={[styles.stepCard, GlobalStyles.floatingShadow]}>
          <Text style={styles.conditionText}>{condition.replace(/_/g, ' ')}</Text>
          <Text style={styles.instructionText}>{cleanStepText}</Text>
        </View>

        <View style={styles.actionsContainer}>
          {!stepDone ? (
            <TouchableOpacity style={styles.markDoneButton} onPress={handleMarkDone}>
              <Text style={styles.markDoneText}>Mark as Done ✔</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.primaryButton} onPress={handleContinue}>
              <Text style={styles.primaryButtonText}>{isLastStep ? 'Complete Treatment' : 'Continue to Next Step'}</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity style={styles.needHelpButton}>
            <Text style={styles.needHelpText}>Need Help?</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.background,
    zIndex: 100,
    elevation: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.large,
    paddingTop: Platform.OS === 'ios' ? 10 : Spacing.standard,
    paddingBottom: Spacing.standard,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.card,
  },
  iconButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 22,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.text,
  },
  scrollContainer: {
    padding: Spacing.large,
    flexGrow: 1,
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: Spacing.large,
  },
  stepCounter: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.textMuted,
    marginBottom: 10,
    letterSpacing: 1,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  dotActive: {
    width: 24,
    backgroundColor: Colors.primary,
  },
  dotCompleted: {
    width: 12,
    backgroundColor: Colors.success,
  },
  dotInactive: {
    width: 12,
    backgroundColor: Colors.border,
  },
  stepCard: {
    backgroundColor: Colors.card,
    borderRadius: 24,
    padding: Spacing.large,
    marginBottom: Spacing.large,
  },
  conditionText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  instructionText: {
    fontSize: 22,
    lineHeight: 32,
    fontWeight: '600',
    color: Colors.text,
  },
  actionsContainer: {
    marginTop: 'auto',
    paddingBottom: Spacing.large,
  },
  markDoneButton: {
    backgroundColor: Colors.card,
    borderWidth: 2,
    borderColor: Colors.primary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: Spacing.standard,
  },
  markDoneText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: Spacing.standard,
    flexDirection: 'row',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.card,
  },
  needHelpButton: {
    paddingVertical: 15,
    alignItems: 'center',
  },
  needHelpText: {
    fontSize: 16,
    color: Colors.textMuted,
    fontWeight: '600',
  },
  completionContainer: {
    flex: 1,
    padding: Spacing.large,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successIconBox: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.large,
  },
  completionTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: Colors.text,
    marginBottom: 15,
    textAlign: 'center',
  },
  completionText: {
    fontSize: 16,
    lineHeight: 24,
    color: Colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  completionActions: {
    width: '100%',
  },
  secondaryButton: {
    backgroundColor: Colors.card,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  tertiaryButton: {
    paddingVertical: 18,
    alignItems: 'center',
  },
  tertiaryButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textMuted,
  },
});
