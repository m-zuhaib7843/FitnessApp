import { useLocalSearchParams } from "expo-router";
import { View, Text, Image, StyleSheet } from "react-native";

export default function DetailScreen() {
  const { title, desc, image } = useLocalSearchParams();

  // `useLocalSearchParams` can return string | string[] | undefined for each param.
  const imageUri = Array.isArray(image) ? image[0] : image;

  return (
    <View style={styles.container}>
      {imageUri ? <Image source={{ uri: imageUri }} style={styles.image} /> : null}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.desc}>{desc}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  image: { width: "100%", height: 200, borderRadius: 10 },
  title: { fontSize: 24, marginVertical: 10 },
  desc: { fontSize: 18 }
});
