import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, KeyboardAvoidingView, Platform, SafeAreaView, Modal, Animated, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../components/Header';
import InputBar from '../components/InputBar';
import MessageBubble from '../components/MessageBubble';
import AIResponseCard from '../components/AIResponseCard';
import IntelligentLoader from '../components/IntelligentLoader';
import TreatmentMode from '../components/TreatmentMode';
import { Colors } from '../constants/Colors';
import { GlobalStyles } from '../constants/Styles';
import { analyzeImage, analyzeQuery, AnalyzeResponse } from '../services/api';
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

const AnimatedMessage = ({ item, renderContent }: { item: Message, renderContent: () => React.ReactNode }) => {
  const slideAnim = useRef(new Animated.Value(20)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      })
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      {renderContent()}
    </Animated.View>
  );
};

const AnimatedEmptyState = () => {
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Elegant, slow 3D floating effect
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -20,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        })
      ])
    ).start();
  }, []);

  return (
    <View style={styles.emptyState}>
      <Animated.View style={[styles.logoContainer, { transform: [{ translateY: floatAnim }] }]}>
        <Image
          source={require('../assets/images/visura_logo_3d.png')}
          style={styles.logoImage}
        />
        {/* Subtle shadow that reacts to the floating */}
        <Animated.View style={[styles.logoShadow, {
          transform: [
            { scale: floatAnim.interpolate({ inputRange: [-20, 0], outputRange: [0.8, 1] }) }
          ],
          opacity: floatAnim.interpolate({ inputRange: [-20, 0], outputRange: [0.3, 0.6] })
        }]} />
      </Animated.View>
    </View>
  );
};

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
      // 🔥 STEP 2: GET RAG STEPS
      const ragResponse = await analyzeQuery(response.condition);

      addMessage({
        type: 'ai_response',
        aiData: {
          condition: ragResponse?.condition,
          confidence: ragResponse?.confidence || 0,
          steps: ragResponse?.steps || "Error: Could not fetch treatment steps.",
        },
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

  const handleSendText = async (text: string) => {
    if (!text.trim()) return;

    addMessage({
      type: 'user_text',
      text,
    });

    setIsProcessing(true);
    addMessage({ type: 'loader' });

    try {
      const ragResponse = await analyzeQuery(text);

      setMessages(prev => prev.filter(m => m.type !== 'loader'));

      addMessage({
        type: 'ai_response',
        aiData: {
          condition: ragResponse.condition,
          confidence: ragResponse.confidence,
          steps: ragResponse.steps,
        },
      });

    } catch (error) {
      setMessages(prev => prev.filter(m => m.type !== 'loader'));

      addMessage({
        type: 'system_error',
        text: 'System busy. Please try again.',
      });
    } finally {
      setIsProcessing(false);
    }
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

  const renderItemContent = (item: Message) => {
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

  const renderItem = ({ item }: { item: Message }) => {
    return <AnimatedMessage item={item} renderContent={() => renderItemContent(item)} />;
  };

  return (
    <LinearGradient
      colors={['#FFFFFF', '#F1F5F9']}
      style={GlobalStyles.container}
    >
      <SafeAreaView style={{ flex: 1 }}>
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
            ListEmptyComponent={<AnimatedEmptyState />}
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
              onSaveCase={() => {
                handleCloseTreatment();
                setMessages([]);
              }}
              onUploadImage={handleUploadConfirmationImage}
              onResetSession={() => {
                handleCloseTreatment();
                setMessages([]);
              }}
            />
          )}
        </Modal>
      </SafeAreaView>
    </LinearGradient>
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
    marginTop: 80,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    width: 250,
    height: 250,
    resizeMode: 'contain',
    borderRadius: 60, // Smooth out the edges if it's square
  },
  logoShadow: {
    width: 150,
    height: 10,
    borderRadius: 50,
    backgroundColor: 'rgba(0,0,0,0.2)',
    marginTop: 30,
    filter: 'blur(4px)', // Optional on some platforms, gives it a soft base shadow
  },
});
