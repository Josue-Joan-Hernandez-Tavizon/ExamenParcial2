import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Nombre: Hernández Tavizón Josué Joán</Text>
      <Text style={styles.text}>Carrera: Desarrollo de Apps Móviles</Text>
      <Text style={styles.text}>Cuatrimestre: 5°A</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("ExampleEvent", { nombre: "Jay" })}
      >
        <Text style={styles.buttonText}>Ir a Eventos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Counter")}
      >
        <Text style={styles.buttonText}>Ir a Contador</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonSecondary}
        onPress={() => navigation.navigate("AboutMeScreen")}
      >
        <Text style={styles.buttonText}>Ir a Sobre mí</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, marginBottom: 10 },
  button: { backgroundColor: "#FFA47F", padding: 15, marginVertical: 10, borderRadius: 8 },
  buttonSecondary: { backgroundColor: "#8100D1", padding: 15, marginVertical: 10, borderRadius: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" }
});