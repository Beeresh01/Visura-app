import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors } from '../constants/Colors';
import { FontAwesome5 } from '@expo/vector-icons';

const STAGED_MESSAGES = [
  "Analyzing image...",
  "Running AI model...",
  "Retrieving medical protocol...",
];

export default function IntelligentLoader() {
  const [stage, setStage] = useState(0);
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    // Pulse animation
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    // Stage updates
    const interval = setInterval(() => {
      setStage((prev) => {
        if (prev < STAGED_MESSAGES.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1500);

    return () => {
      pulse.stop();
      clearInterval(interval);
    };
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.loaderBox}>
        <Animated.View style={[styles.iconContainer, { transform: [{ scale: pulseAnim }] }]}>
          <FontAwesome5 name="brain" size={24} color={Colors.primary} />
        </Animated.View>
        <Text style={styles.messageText}>{STAGED_MESSAGES[stage]}</Text>
        
        {/* Simple dots indicator for stages */}
        <View style={styles.dotsContainer}>
          {STAGED_MESSAGES.map((_, index) => (
            <View 
              key={index} 
              style={[
                styles.dot, 
                { backgroundColor: index <= stage ? Colors.primary : Colors.border }
              ]} 
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    alignItems: 'center',
  },
  loaderBox: {
    backgroundColor: Colors.card,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    shadowColor: Colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    minWidth: 200,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  messageText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 15,
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
