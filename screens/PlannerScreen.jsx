import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const fakeMeals = [
  { id: '1', name: 'Pizza' },
  { id: '2', name: 'Burger' },
  { id: '3', name: 'Pasta' },
  { id: '4', name: 'Salad' },
  { id: '5', name: 'Steak' },
  { id: '6', name: 'Sushi' },
  { id: '7', name: 'Tacos' },
];

export default function PlannerScreen() {
  const [plannerData, setPlannerData] = useState({
    Mon: [],
    Tue: [],
    Wed: [],
    Thu: [],
    Fri: [],
    Sat: [],
    Sun: [],
  });

  const [selectedMeal, setSelectedMeal] = useState(null);

  const handleSelectMeal = (meal) => {
    if (selectedMeal?.id === meal.id) {
      setSelectedMeal(null);
    } else {
      setSelectedMeal(meal);
    }
  };

  const handleAddMealToDay = (day) => {
    if (!selectedMeal) return;

    setPlannerData((prev) => {
      if (prev[day].some((m) => m.id === selectedMeal.id)) return prev;

      return {
        ...prev,
        [day]: [...prev[day], selectedMeal],
      };
    });

    setSelectedMeal(null);
  };

  const handleRemoveMealFromDay = (day, mealId) => {
    setPlannerData((prev) => ({
      ...prev,
      [day]: prev[day].filter((m) => m.id !== mealId),
    }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a Meal, then Tap a Day to Add</Text>

      <ScrollView
        horizontal
        style={styles.mealsScroll}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.mealsScrollContent}
      >
        {fakeMeals.map((meal) => {
          const isSelected = selectedMeal?.id === meal.id;
          return (
            <TouchableOpacity
              key={meal.id}
              style={[styles.mealBox, isSelected && styles.mealBoxSelected]}
              onPress={() => handleSelectMeal(meal)}
              activeOpacity={0.8}
            >
              <Text style={[styles.mealText, isSelected && styles.mealTextSelected]}>
                {meal.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView style={styles.daysContainer} showsVerticalScrollIndicator={false}>
        {days.map((day) => (
          <View key={day} style={styles.dayRow}>
            <TouchableOpacity
              style={styles.dayLabelContainer}
              activeOpacity={0.8}
              onPress={() => handleAddMealToDay(day)}
            >
              <Text style={styles.dayLabel}>{day}</Text>
            </TouchableOpacity>

            {plannerData[day].length === 0 ? (
              <Text style={styles.noMealsText}>

              </Text>
            ) : (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.assignedMealsScroll}
              >
                {plannerData[day].map((meal) => (
                  <TouchableOpacity
                    key={meal.id}
                    style={styles.assignedMeal}
                    onPress={() => handleRemoveMealFromDay(day, meal.id)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.assignedMealText}>{meal.name} 
                      <Text style={styles.assignedMealText2}>&nbsp;&nbsp;✕</Text>
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    paddingHorizontal: 16,
    backgroundColor: '#f5f7fa',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 18,
    color: '#000000ff',
    textAlign: 'left',
  },
  mealsScroll: {
    maxHeight: 50,
    marginBottom: 30,
  },
  mealsScrollContent: {
    alignItems: 'center',
  },
  mealBox: {
    backgroundColor: '#000000ff', // Blue 600
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginHorizontal: 8,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000ff', // Blue 800 shadow
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  mealBoxSelected: {
    backgroundColor: '#f97316', // Orange 500
    shadowColor: '#c2410c',
    shadowOpacity: 0.5,
  },
  mealText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  mealTextSelected: {
    fontWeight: '700',
  },

  daysContainer: {
    flex: 1,
  },
  dayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  dayLabelContainer: {
    width: 50,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dayLabel: {
    fontWeight: '700',
    fontSize: 14,
  },

  noMealsText: {
    fontSize: 12,
    fontStyle: 'italic',
  },

  assignedMealsScroll: {
    alignItems: 'center',
    paddingRight: 10,
  },

  assignedMeal: {
    backgroundColor: '#ecececff', // Indigo 200
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginHorizontal: 6,
    borderRadius: 14,
    shadowColor: 'rgba(219, 219, 219, 1)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.35,
    shadowRadius: 4,
    elevation: 3,
  },
  assignedMealText: {
    fontWeight: '600',
    fontSize: 12,
    color: '#000000ff',
  },
  assignedMealText2 : {
    fontWeight : '700', 
    fontSize : 12, 
    color : "red", 
  }
});
