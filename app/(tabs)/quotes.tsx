import { useEffect, useState } from "react";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";

export default function QuoteScreen() {
  type Quote = { text: string; author?: string | null };
  const [quote, setQuote] = useState<Quote | null>(null);

  useEffect(() => {
    fetch("https://type.fit/api/quotes")
      .then(res => res.json())
      .then((data: unknown) => {
        if (!Array.isArray(data) || data.length === 0) return;
        const random = data[Math.floor(Math.random() * data.length)];
        // guard in case shape is unexpected
        if (random && typeof random === "object" && "text" in (random as any)) {
          const r = random as Quote;
          setQuote(r);
        }
      })
      .catch(() => {
        // ignore errors and keep quote null
      });
  }, []);

  if (!quote) return <ActivityIndicator size="large" />;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>“{quote.text}”</Text>
      <Text style={styles.author}>- {quote.author || "Unknown"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 30 },
  text: { fontSize: 20, fontStyle: "italic", marginBottom: 10 },
  author: { textAlign: "right", fontSize: 18 }
});
