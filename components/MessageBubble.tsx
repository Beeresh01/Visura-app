import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Colors } from '../constants/Colors';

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
        <View style={styles.imageWrapper}>
          <Image source={{ uri: imageUri }} style={styles.image} />
          {status && (
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{status}</Text>
            </View>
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
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 4,
    position: 'relative',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  image: {
    width: 250,
    height: 250,
    resizeMode: 'cover',
  },
  statusBadge: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    backgroundColor: 'rgba(26, 53, 87, 0.8)', // Primary color with opacity
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    color: Colors.card,
    fontSize: 12,
    fontWeight: 'bold',
  },
});
