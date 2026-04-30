import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, KeyboardAvoidingView, Platform, SafeAreaView, Modal } from 'react-native';
import Header from '../components/Header';
import InputBar from '../components/InputBar';
import MessageBubble from '../components/MessageBubble';
import AIResponseCard from '../components/AIResponseCard';
import IntelligentLoader from '../components/IntelligentLoader';
import TreatmentMode from '../components/TreatmentMode';
import { Colors } from '../constants/Colors';
import { GlobalStyles } from '../constants/Styles';
import { analyzeImage, AnalyzeResponse } from '../services/api';
import { saveCase } from '../services/storage';

type MessageType = 'user_text' | 'user_image' | 'loader' | 'ai_response' | 'system_error';

interface Message {
  id: string;
  type: MessageType;
  text?: string;
  imageUri?: string;
  aiData?: AnalyzeResponse;
  status?: string;
}

export default function MainScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Treatment Mode State
  const [isTreatmentMode, setIsTreatmentMode] = useState(false);
  const [treatmentData, setTreatmentData] = useState<{ steps: string[], condition: string } | null>(null);

  const flatListRef = useRef<FlatList>(null);

  const addMessage = (msg: Omit<Message, 'id'>) => {
    setMessages(prev => [...prev, { ...msg, id: Date.now().toString() + Math.random().toString() }]);
  };

  const handleSendImage = async (uri: string) => {
    addMessage({
      type: 'user_image',
      imageUri: uri,
      status: 'Ready to analyze',
    });

    setIsProcessing(true);
    addMessage({ type: 'loader' });

    try {
      const response = await analyzeImage(uri);
      
      setMessages(prev => prev.filter(m => m.type !== 'loader'));
      addMessage({
        type: 'ai_response',
        aiData: response,
      });

      await saveCase(uri, response);

    } catch (error: any) {
      setMessages(prev => prev.filter(m => m.type !== 'loader'));
      addMessage({
        type: 'system_error',
        text: error.message || 'System busy. Please try again.',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSendText = (text: string) => {
    addMessage({
      type: 'user_text',
      text,
    });

    setIsProcessing(true);
    addMessage({ type: 'loader' });

    setTimeout(() => {
      setMessages(prev => prev.filter(m => m.type !== 'loader'));
      addMessage({
        type: 'system_error',
        text: 'Please upload an image of the injury for the AI to analyze properly.',
      });
      setIsProcessing(false);
    }, 2000);
  };

  const handleStartTreatment = (aiData: AnalyzeResponse) => {
    const stepsList = aiData.steps.split('\n').filter(step => step.trim().length > 0);
    setTreatmentData({
      steps: stepsList,
      condition: aiData.condition,
    });
    setIsTreatmentMode(true);
  };

  const handleCloseTreatment = () => {
    setIsTreatmentMode(false);
    setTreatmentData(null);
  };

  const handleUploadConfirmationImage = () => {
    handleCloseTreatment();
    addMessage({
      type: 'system_error',
      text: 'Please take a clear photo of the stabilized area to confirm treatment.',
    });
  };

  const renderItem = ({ item }: { item: Message }) => {
    switch (item.type) {
      case 'user_text':
        return <MessageBubble text={item.text} isUser={true} />;
      case 'user_image':
        return <MessageBubble imageUri={item.imageUri} isUser={true} status={item.status} />;
      case 'loader':
        return <IntelligentLoader />;
      case 'ai_response':
        if (item.aiData) {
          return (
            <AIResponseCard 
              condition={item.aiData.condition}
              confidence={item.aiData.confidence}
              steps={item.aiData.steps}
              onStartTreatment={() => handleStartTreatment(item.aiData!)}
            />
          );
        }
        return null;
      case 'system_error':
        return <MessageBubble text={item.text} isUser={false} />;
      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={GlobalStyles.container}>
      <Header />
      
      <KeyboardAvoidingView 
        style={styles.keyboardView} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.chatContainer}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Welcome to VISURA</Text>
              <Text style={styles.emptySubtitle}>
                Capture or upload an image of the injury to get immediate AI-assisted protocol guidance.
              </Text>
            </View>
          }
        />
        
        <InputBar 
          onSendImage={handleSendImage} 
          onSendText={handleSendText} 
          disabled={isProcessing} 
        />
      </KeyboardAvoidingView>

      <Modal
        visible={isTreatmentMode}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={handleCloseTreatment}
      >
        {treatmentData && (
          <TreatmentMode 
            steps={treatmentData.steps}
            condition={treatmentData.condition}
            onClose={handleCloseTreatment}
            onSaveCase={handleCloseTreatment} // Since we save on analysis, we just close here, or we could redirect to history
            onUploadImage={handleUploadConfirmationImage}
          />
        )}
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  chatContainer: {
    padding: 15,
    paddingBottom: 20,
    flexGrow: 1,
    justifyContent: 'flex-end',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    marginTop: 100,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 22,
  },
});
