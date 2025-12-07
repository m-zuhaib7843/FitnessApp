import { useState } from "react";
import { View, TextInput, Button, StyleSheet, Text } from "react-native";

export default function AddExerciseScreen() {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add New Exercise</Text>

      <TextInput placeholder="Exercise Name" style={styles.input} onChangeText={setTitle} />
      <TextInput placeholder="Description" style={styles.input} onChangeText={setDesc} />
      <TextInput placeholder="Image URL (optional)" style={styles.input} onChangeText={setImage} />

      <Button title="Save Exercise" onPress={() => alert("Exercise Saved (dummy action)")}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  heading: { fontSize: 22, marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#777",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8
  }
});
