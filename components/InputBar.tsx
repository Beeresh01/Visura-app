import React, { useState } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Colors } from '../constants/Colors';
import { GlobalStyles } from '../constants/Styles';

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
      style={[styles.container, GlobalStyles.headerShadow]}
    >
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.iconButton} onPress={handleCamera} disabled={disabled}>
          <FontAwesome5 name="camera" size={20} color={disabled ? Colors.border : Colors.primary} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.iconButton} onPress={handleGallery} disabled={disabled}>
          <FontAwesome5 name="image" size={20} color={disabled ? Colors.border : Colors.primary} />
        </TouchableOpacity>

        {/* Microphone placeholder for future or visual only as per reqs */}
        <TouchableOpacity style={styles.iconButton} disabled={disabled}>
          <FontAwesome5 name="microphone" size={20} color={disabled ? Colors.border : Colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Type a message or symptom..."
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
          <Ionicons name="send" size={18} color={Colors.card} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingBottom: Platform.OS === 'ios' ? 30 : 15, // Safe area bottom
  },
  actionRow: {
    flexDirection: 'row',
    marginBottom: 10,
    gap: 15,
  },
  iconButton: {
    padding: 10,
    backgroundColor: Colors.background,
    borderRadius: 50,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingTop: 12,
    paddingBottom: 12,
    minHeight: 45,
    maxHeight: 100,
    color: Colors.text,
    fontSize: 16,
  },
  sendButton: {
    backgroundColor: Colors.primary,
    width: 45,
    height: 45,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    marginBottom: 0,
  },
  sendButtonDisabled: {
    backgroundColor: Colors.border,
  },
});
