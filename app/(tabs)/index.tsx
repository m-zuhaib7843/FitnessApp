import { Link } from "expo-router";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";

export default function HomeScreen() {
  const [exercises, setExercises] = useState([
    { id: 1, title: 'Push Ups', desc: 'A basic upper-body workout.', image: 'https://via.placeholder.com/150' },
    { id: 2, title: 'Squats', desc: 'Strengthen your legs and core.', image: 'https://via.placeholder.com/150' },
  ]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Exercises</Text>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Link
            href={{
              pathname: "/detail",
              params: item
            }}
            asChild
          >
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemText}>{item.title}</Text>
            </TouchableOpacity>
          </Link>
        )}
      />

      <Link href="/add" asChild>
        <TouchableOpacity style={styles.button}><Text>Add Exercise</Text></TouchableOpacity>
      </Link>

      <Link href="/quotes" asChild>
        <TouchableOpacity style={styles.button}><Text>Motivational Quotes</Text></TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  heading: { fontSize: 24, marginBottom: 20 },
  item: {
    backgroundColor: "#ddd",
    padding: 15,
    marginVertical: 5,
    borderRadius: 8
  },
  itemText: { fontSize: 18 },
  button: {
    padding: 15,
    backgroundColor: "#add8e6",
    marginVertical: 10,
    borderRadius: 8,
    alignItems: "center"
  }
});
