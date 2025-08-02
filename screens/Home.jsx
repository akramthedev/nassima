import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  Image
} from 'react-native';

const fakeMeals = [
  { id: '1', name: 'Grilled Chicken Salad' },
  { id: '2', name: 'Spaghetti Bolognese' },
  { id: '3', name: 'Avocado Toast' },
];



const fakeFriends = [
  { id: '1', name: 'Alice', avatar: 'https://i.pravatar.cc/60?u=1' },
  { id: '2', name: 'Bob', avatar: 'https://i.pravatar.cc/60?u=2' },
  { id: '3', name: 'Charlie', avatar: 'https://i.pravatar.cc/60?u=3' },
  { id: '4', name: 'Diana', avatar: 'https://i.pravatar.cc/60?u=4' },
  { id: '5', name: 'Eve', avatar: 'https://i.pravatar.cc/60?u=5' },
];


const fakePlanner = {
  Monday: 'Grilled Chicken Salad',
  Tuesday: 'Spaghetti Bolognese',
  Wednesday: null,
  Thursday: 'Avocado Toast',
  Friday: null,
  Saturday: 'Pizza',
  Sunday: 'Salmon with Quinoa',
};

export default function Home({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Hello Nassima 👋</Text>

     <View style={styles.section}>
        <Text style={styles.sectionTitle}>Friends</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {fakeFriends.map((friend) => (
            <View key={friend.id} style={styles.friendCard}>
              <Image source={{ uri: friend.avatar }} style={styles.friendAvatar} />
              <Text style={styles.friendName}>{friend.name}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Weekly Planner</Text>
        {Object.entries(fakePlanner).map(([day, meal]) => (
          <View key={day} style={styles.plannerRow}>
            <Text style={styles.day}>{day}</Text>
            <Text style={styles.meal}>{meal || 'No Meal Assigned'}</Text>
          </View>
        ))}
        <TouchableOpacity onPress={()=>{navigation.navigate("Planner")}} >
          <Text style={styles.action}>View Full Planner</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginBottom: Platform.OS === 'android' ? 60 : 60,
    backgroundColor: '#FAFAFA',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'left',
    marginBottom: 15,
    marginTop :15, 
    color: '#222',
  },
  section: {
    marginBottom: 30,
    padding: 15,
    backgroundColor: '#FFF',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionX: {
    marginBottom: 30,
    padding: 15,
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#000',
  },
  link: {
    fontSize: 16,
    color: '#444',
    marginBottom: 6,
  },
  action: {
    fontSize: 14,
    color: '#b0b0b0ff',
    fontWeight: '500',
    marginTop: 10,
  },
  plannerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  day: {
    fontWeight: '600',
    color: '#555',
  },
  meal: {
    color: '#777',
    fontStyle: 'italic',
  },
  comingSoon: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#999',
    marginBottom: 4,
  },
  friendCard: {
    alignItems: 'center',
    marginRight: 15,
  },
  friendAvatar: {
    width: 50,
    height: 50,
    borderRadius: 30,
    backgroundColor: '#ccc',
  },
  friendName: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: '500',
  },
});