import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SingleMealScreen({ route, navigation }) {
  const { meal } = route.params;
  const [mealName, setMealName] = useState('');
  const [ingredientList, setIngredientList] = useState([]);
  const [selectedIngredients, setSelectedIngredients] = useState([]);

  useEffect(() => {
    setMealName(meal.name);
    loadIngredients();
    loadMealIngredients();
  }, []);

  const loadIngredients = async () => {
    const storedIngredients = await AsyncStorage.getItem('ingredients');
    setIngredientList(storedIngredients ? JSON.parse(storedIngredients) : []);
  };

  const loadMealIngredients = () => {
    setSelectedIngredients(meal.ingredients.map((i) => i.id));
  };

  const toggleSelect = (id) => {
    if (selectedIngredients.includes(id)) {
      setSelectedIngredients(selectedIngredients.filter((i) => i !== id));
    } else {
      setSelectedIngredients([...selectedIngredients, id]);
    }
  };

  const saveMeal = async () => {
    if (mealName.trim() === '' || selectedIngredients.length === 0) {
      Alert.alert('Error', 'Meal name and ingredients cannot be empty');
      return;
    }
    const storedMeals = await AsyncStorage.getItem('meals');
    let meals = storedMeals ? JSON.parse(storedMeals) : [];

    const updatedIngredients = ingredientList.filter((i) =>
      selectedIngredients.includes(i.id)
    );

    const updatedMeals = meals.map((m) =>
      m.id === meal.id ? { ...m, name: mealName.trim(), ingredients: updatedIngredients } : m
    );

    await AsyncStorage.setItem('meals', JSON.stringify(updatedMeals));
    Alert.alert('Success', 'Meal updated');
    navigation.goBack();
  };

  const deleteMeal = async () => {
    Alert.alert('Delete Meal', 'Are you sure you want to delete this meal?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          const storedMeals = await AsyncStorage.getItem('meals');
          let meals = storedMeals ? JSON.parse(storedMeals) : [];
          const filteredMeals = meals.filter((m) => m.id !== meal.id);
          await AsyncStorage.setItem('meals', JSON.stringify(filteredMeals));
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Meal</Text>
      <TextInput
        value={mealName}
        onChangeText={setMealName}
        placeholder="Meal name"
        style={styles.input}
      />
      <Text style={styles.subTitle}>Select Ingredients</Text>
      {ingredientList.length === 0 ? (
        <Text>No ingredients found. Please add ingredients first.</Text>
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
      <View style={styles.buttonsRow}>

     
       

        <TouchableOpacity
          onPress={deleteMeal}
          style={{
            backgroundColor: '#ffffffff',
            paddingVertical: 12,
            paddingHorizontal: 20,
            borderRadius: 8,
            alignItems: 'center',
            width : "48%",
          }}
        >
          <Text
            style={{
              color: '#000',
              fontSize: 15,
              fontWeight: 'bold',
            }}
          >
            Delete
          </Text>
        </TouchableOpacity>


        
         <TouchableOpacity
          onPress={saveMeal}
          style={{
            backgroundColor: '#000000',
            paddingVertical: 12,
            paddingHorizontal: 20,
            borderRadius: 8,
            width : "48%",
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
            Save
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20,  },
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
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
});
