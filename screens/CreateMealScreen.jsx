import React, { useState, useCallback } from 'react';
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet, Platform, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function CreateMealScreen() {
  const [ingredientList, setIngredientList] = useState([]);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [mealName, setMealName] = useState('');
  const [meals, setMeals] = useState([]);

  const loadIngredients = async () => {
    const storedIngredients = await AsyncStorage.getItem('ingredients');
    setIngredientList(storedIngredients ? JSON.parse(storedIngredients) : []);
  };

  const loadMeals = async () => {
    const storedMeals = await AsyncStorage.getItem('meals');
    setMeals(storedMeals ? JSON.parse(storedMeals) : []);
  };

  useFocusEffect(
    useCallback(() => {
      loadIngredients();
      loadMeals();
    }, [])
  );

  const saveMeals = async (data) => {
    await AsyncStorage.setItem('meals', JSON.stringify(data));
  };

  const toggleSelect = (id) => {
    if (selectedIngredients.includes(id)) {
      setSelectedIngredients(selectedIngredients.filter((i) => i !== id));
    } else {
      setSelectedIngredients([...selectedIngredients, id]);
    }
  };

  const addMeal = () => {
    if (mealName.trim() === '' || selectedIngredients.length === 0) return;
    const selectedItems = ingredientList.filter((i) => selectedIngredients.includes(i.id));
    const newMeal = { id: Date.now().toString(), name: mealName.trim(), ingredients: selectedItems };
    const updatedMeals = [...meals, newMeal];
    setMeals(updatedMeals);
    saveMeals(updatedMeals);
    setMealName('');
    setSelectedIngredients([]);
    Alert.alert('Meal created', 'Your meal was created successfully!')
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create a Meal</Text>
      <TextInput
        value={mealName}
        onChangeText={setMealName}
        placeholder="Meal name"
        style={styles.input}
      />
      <Text style={styles.subTitle}>Select Ingredients</Text>
      {ingredientList.length === 0 ? (
        <Text style={{ marginBottom: 10 }}>
          No ingredients yet. Create some on the Ingredients page.
        </Text>
      ) : (
        <FlatList
          data={ingredientList}
          keyExtractor={(item) => item.id}
          numColumns={2}
          renderItem={({ item }) => {
            const selected = selectedIngredients.includes(item.id);
            return (
              <TouchableOpacity
                style={[styles.ingredientItem, selected && styles.ingredientSelected]}
                onPress={() => toggleSelect(item.id)}
              >
                <Text style={{ color: selected ? '#000' : '#000' }}>{item.name}</Text>
              </TouchableOpacity>
            );
          }}
        />
      )}
      <TouchableOpacity
        onPress={addMeal}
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
            color: 'white',
            fontSize: 16,
            fontWeight: 'bold',
          }}
        >
          Add Meal
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50, marginBottom: Platform.OS === 'android' ? 95 : 60 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  subTitle: { fontSize: 16, fontWeight: '600', marginVertical: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  ingredientItem: {
    flex: 1,
    margin: 5,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#eee',
    alignItems: 'center',
  },
  ingredientSelected: {
    backgroundColor: '#dadadaff',
  },
});
