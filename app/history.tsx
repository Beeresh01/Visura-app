import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { FontAwesome5 } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { GlobalStyles } from '../constants/Styles';
import { getHistory, SavedCase, clearHistory } from '../services/storage';

export default function HistoryScreen() {
  const [history, setHistory] = useState<SavedCase[]>([]);
  const router = useRouter();

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const data = await getHistory();
    setHistory(data);
  };

  const handleClear = async () => {
    await clearHistory();
    setHistory([]);
  };

  const renderItem = ({ item }: { item: SavedCase }) => {
    const date = new Date(item.timestamp).toLocaleString();
    let confidenceColor = Colors.success;
    if (item.confidence < 0.3) confidenceColor = Colors.danger;
    else if (item.confidence <= 0.6) confidenceColor = Colors.warning;

    return (
      <View style={[styles.card, GlobalStyles.cardShadow]}>
        <Image source={{ uri: item.imageUri }} style={styles.thumbnail} />
        <View style={styles.cardContent}>
          <Text style={styles.condition} numberOfLines={1}>
            {item.condition.replace(/_/g, ' ')}
          </Text>
          <View style={styles.metaRow}>
            <View style={[styles.badge, { backgroundColor: confidenceColor + '20' }]}>
              <Text style={[styles.badgeText, { color: confidenceColor }]}>
                {(item.confidence * 100).toFixed(0)}% Match
              </Text>
            </View>
            <Text style={styles.date}>{date}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={GlobalStyles.container}>
      <Stack.Screen 
        options={{
          headerTitle: 'Case History',
          headerStyle: { backgroundColor: Colors.card },
          headerTintColor: Colors.primary,
          headerRight: () => (
            <TouchableOpacity onPress={handleClear} style={{ marginRight: 15 }}>
              <Text style={{ color: Colors.danger, fontWeight: 'bold' }}>Clear</Text>
            </TouchableOpacity>
          ),
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 15 }}>
              <FontAwesome5 name="times" size={20} color={Colors.text} />
            </TouchableOpacity>
          )
        }} 
      />

      <FlatList
        data={history}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <FontAwesome5 name="folder-open" size={48} color={Colors.border} style={{ marginBottom: 15 }} />
            <Text style={styles.emptyTitle}>No History</Text>
            <Text style={styles.emptySubtitle}>Saved cases will appear here.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    padding: 15,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  condition: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  date: {
    fontSize: 11,
    color: Colors.textMuted,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 5,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textMuted,
  },
});
