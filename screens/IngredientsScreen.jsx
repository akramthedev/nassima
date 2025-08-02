import React, { useState, useCallback } from 'react';
import { View, TextInput, Button, FlatList, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function IngredientsScreen() {
  const [ingredients, setIngredients] = useState([]);
  const [input, setInput] = useState('');

  const loadIngredients = async () => {
    const stored = await AsyncStorage.getItem('ingredients');
    if (stored) setIngredients(JSON.parse(stored));
    else setIngredients([]);
  };

  useFocusEffect(
    useCallback(() => {
      loadIngredients();
    }, [])
  );

  const saveIngredients = async (data) => {
    await AsyncStorage.setItem('ingredients', JSON.stringify(data));
  };

  const addIngredient = () => {
    if (input.trim() === '') return;
    const updated = [...ingredients, { id: Date.now().toString(), name: input.trim() }];
    setIngredients(updated);
    saveIngredients(updated);
    setInput('');
  };

  const deleteIngredient = (id) => {
    const updated = ingredients.filter((item) => item.id !== id);
    setIngredients(updated);
    saveIngredients(updated);
  };

  const renderItem = ({ item }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.item}>{item.name}</Text>
        <TouchableOpacity
          onPress={() => deleteIngredient(item.id)}
          style={{
            backgroundColor: '#ffffffff',
            paddingVertical: 7,
            paddingHorizontal: 10,
            borderRadius: 8,
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              color: '#000',
              fontSize: 13,
              fontWeight: 'bold',
            }}
          >
            Delete
          </Text>
        </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Ingredient</Text>
      <TextInput
        value={input}
        onChangeText={setInput}
        placeholder="e.g. Tomato"
        style={styles.input}
      />
      <TouchableOpacity
          onPress={addIngredient}
          style={{
            backgroundColor: '#000000',
            paddingVertical: 12,
            paddingHorizontal: 20,
            borderRadius: 8,
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              color: '#fff',
              fontSize: 15,
              fontWeight: 'bold',
            }}
          >
            Add
          </Text>
        </TouchableOpacity>
      <FlatList
        data={ingredients}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20,  },
  title: { fontSize: 20, marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  list: { marginTop: 20 },
  itemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderColor: '#ddd',
    paddingVertical: 10,
  },
  item: {
    fontSize: 16,
  },
  deleteButton: {
    backgroundColor: '#e33057',
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 5,
  },
  deleteText: {
    color: '#fff',
    fontWeight: '600',
  },
});
