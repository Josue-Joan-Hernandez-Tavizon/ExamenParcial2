import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function FoodFavScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Mis comidas favoritas</Text>

      <Image style={styles.image} source={{ uri: "https://www.lafatfluencer.com/wp-content/uploads/2023/07/Crispy-BBQ-Bacon.jpeg" }} />
      <Image style={styles.image} source={{ uri: "https://i.ytimg.com/vi/17bkGsVareI/maxresdefault.jpg" }} />
      <Image style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQx0yiEdZqILffET1XlmKU1MUhujYghwGagw&s" }} />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AboutMeScreen")}
      >
        <Text style={styles.buttonText}>Volver a About Me</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  text: { fontSize: 20, marginBottom: 20, fontWeight: "bold" },
  image: { width: 200, height: 150, marginVertical: 10, borderRadius: 10 },
  button: { backgroundColor: "#8100D1", padding: 15, marginVertical: 10, borderRadius: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" }
});
