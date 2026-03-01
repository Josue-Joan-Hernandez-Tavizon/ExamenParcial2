import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function AboutMeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Hola, soy Joan o Jay. Estudio en la UTD en 5°A en la carrera de TI.</Text>
      <Text style={styles.text}>Aquí encontrarás mis comidas y películas favoritas.</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("FoodFavScreen")}>
        <Text style={styles.buttonText}>Ir a Comidas Favoritas</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("MoviesFavScreen")}>
        <Text style={styles.buttonText}>Ir a Películas Favoritas</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.navigate("Home")}>
        <Text style={styles.buttonText}>Volver a Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  text: { fontSize: 18, marginBottom: 15, textAlign: "center" },
  button: { backgroundColor: "#FFA47F", padding: 15, marginVertical: 10, borderRadius: 8 },
  buttonSecondary: { backgroundColor: "#8100D1", padding: 15, marginVertical: 10, borderRadius: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" }
});
