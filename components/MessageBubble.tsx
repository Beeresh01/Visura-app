import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/Colors';
import { GlobalStyles } from '../constants/Styles';

interface MessageBubbleProps {
  text?: string;
  imageUri?: string;
  isUser: boolean;
  status?: string; // e.g. "Ready to analyze"
}

export default function MessageBubble({ text, imageUri, isUser, status }: MessageBubbleProps) {
  return (
    <View style={[styles.container, isUser ? styles.userContainer : styles.systemContainer]}>
      {imageUri && (
        <View style={[styles.imageWrapper, GlobalStyles.cardShadow]}>
          <Image source={{ uri: imageUri }} style={styles.image} />
          {status && (
            <>
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.6)']}
                style={styles.gradient}
              />
              <View style={styles.statusBadge}>
                <View style={styles.statusDot} />
                <Text style={styles.statusText}>{status}</Text>
              </View>
            </>
          )}
        </View>
      )}
      {text && (
        <View style={[styles.bubble, isUser ? styles.userBubble : styles.systemBubble]}>
          <Text style={[styles.text, isUser ? styles.userText : styles.systemText]}>
            {text}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
    maxWidth: '85%',
  },
  userContainer: {
    alignSelf: 'flex-end',
  },
  systemContainer: {
    alignSelf: 'flex-start',
  },
  bubble: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    elevation: 1,
    shadowColor: Colors.text,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  userBubble: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  systemBubble: {
    backgroundColor: Colors.card,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  text: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: Colors.card,
  },
  systemText: {
    color: Colors.text,
  },
  imageWrapper: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 4,
    position: 'relative',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  image: {
    width: 260,
    height: 260,
    resizeMode: 'cover',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 80,
  },
  statusBadge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20, // pill style
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
    marginRight: 6,
  },
  statusText: {
    color: Colors.text,
    fontSize: 12,
    fontWeight: 'bold',
  },
});
