import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Colors } from '../constants/Colors';
import { GlobalStyles, Spacing } from '../constants/Styles';

interface InputBarProps {
  onSendImage: (uri: string) => void;
  onSendText: (text: string) => void;
  disabled: boolean;
}

export default function InputBar({ onSendImage, onSendText, disabled }: InputBarProps) {
  const [text, setText] = useState('');

  const handleCamera = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (permissionResult.granted === false) {
      alert("You've refused to allow this app to access your camera!");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      onSendImage(result.assets[0].uri);
    }
  };

  const handleGallery = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      onSendImage(result.assets[0].uri);
    }
  };

  const handleSendText = () => {
    if (text.trim().length > 0) {
      onSendText(text.trim());
      setText('');
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.keyboardContainer}
    >
      <View style={[styles.container, GlobalStyles.floatingShadow]}>
        <View style={styles.actionRow}>
          <TouchableOpacity style={styles.iconButton} onPress={handleCamera} disabled={disabled}>
            <FontAwesome5 name="camera" size={18} color={disabled ? Colors.textMuted : Colors.primary} />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.iconButton} onPress={handleGallery} disabled={disabled}>
            <FontAwesome5 name="image" size={18} color={disabled ? Colors.textMuted : Colors.primary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton} disabled={disabled}>
            <FontAwesome5 name="microphone" size={18} color={disabled ? Colors.textMuted : Colors.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Describe the injury..."
            placeholderTextColor={Colors.textMuted}
            value={text}
            onChangeText={setText}
            editable={!disabled}
            multiline
          />
          <TouchableOpacity 
            style={[
              styles.sendButton, 
              (!text.trim() || disabled) && styles.sendButtonDisabled
            ]} 
            onPress={handleSendText}
            disabled={!text.trim() || disabled}
          >
            <Ionicons name="send" size={16} color={Colors.card} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    paddingHorizontal: Spacing.standard,
    paddingBottom: Platform.OS === 'ios' ? 30 : Spacing.standard,
    backgroundColor: 'transparent',
  },
  container: {
    backgroundColor: Colors.card,
    borderRadius: 24,
    paddingHorizontal: Spacing.standard,
    paddingVertical: Spacing.small,
  },
  actionRow: {
    flexDirection: 'row',
    marginBottom: Spacing.small,
    gap: Spacing.small,
  },
  iconButton: {
    padding: 12,
    backgroundColor: Colors.background,
    borderRadius: 16,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: 20,
    paddingHorizontal: Spacing.standard,
    paddingTop: 12,
    paddingBottom: 12,
    minHeight: 48,
    maxHeight: 120,
    color: Colors.text,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: Colors.primary,
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Spacing.small,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  sendButtonDisabled: {
    backgroundColor: Colors.border,
    shadowOpacity: 0,
    elevation: 0,
  },
});
