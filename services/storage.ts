import AsyncStorage from '@react-native-async-storage/async-storage';
import { AnalyzeResponse } from './api';

const HISTORY_KEY = '@visura_case_history';

export interface SavedCase {
  id: string;
  imageUri: string;
  condition: string;
  confidence: number;
  steps: string;
  timestamp: number;
}

export const saveCase = async (imageUri: string, response: AnalyzeResponse): Promise<void> => {
  try {
    const newCase: SavedCase = {
      id: Date.now().toString(),
      imageUri,
      condition: response.condition,
      confidence: response.confidence,
      steps: response.steps,
      timestamp: Date.now(),
    };

    const existingHistory = await getHistory();
    const updatedHistory = [newCase, ...existingHistory];
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory));
  } catch (error) {
    console.error('Failed to save case to history:', error);
  }
};

export const getHistory = async (): Promise<SavedCase[]> => {
  try {
    const historyJson = await AsyncStorage.getItem(HISTORY_KEY);
    return historyJson ? JSON.parse(historyJson) : [];
  } catch (error) {
    console.error('Failed to retrieve case history:', error);
    return [];
  }
};

export const clearHistory = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('Failed to clear history:', error);
  }
};
