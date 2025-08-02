import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Platform, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function MealsScreen({ navigation }) {
  const [meals, setMeals] = useState([]);

  const loadMeals = async () => {
    const storedMeals = await AsyncStorage.getItem('meals');
    setMeals(storedMeals ? JSON.parse(storedMeals) : []);
  };

  useFocusEffect(
    useCallback(() => {
      loadMeals();
    }, [])
  );

  const goToSingleMeal = (meal) => {
    navigation.navigate('SingleMeal', { meal });
  };

  const goToCreateMeal = () => {
    navigation.navigate('CreateMeal');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meals List</Text>
      {meals.length === 0 ? (
        <Text style={{marginBottom : 10}} >No meals created yet.</Text>
      ) : (
        <FlatList
          data={meals}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.mealItem} onPress={() => goToSingleMeal(item)}>
              <Text style={styles.mealName}>{item.name}</Text>
              <Text style={styles.ingredientsLabel}>Ingredients:</Text>
              {item.ingredients.map((ing) => (
                <Text key={ing.id} style={styles.ingredientText}>- {ing.name}</Text>
              ))}
            </TouchableOpacity>
          )}
          style={{ marginTop: 10 }}
        />
      )}
      <TouchableOpacity
        onPress={goToCreateMeal}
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
          Create New Meal
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginBottom: Platform.OS === 'android' ? 60 : 60 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 10, marginTop: 10 },
  mealItem: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    borderColor: '#ddd',
    borderWidth: 1,
  },
  mealName: { fontSize: 18, fontWeight: 'bold' },
  ingredientsLabel: { marginTop: 5, fontWeight: '600' },
  ingredientText: { marginLeft: 10 },

 


});
