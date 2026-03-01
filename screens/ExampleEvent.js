import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

export default function ExampleEvent({ navigation, route }) {
  const { nombre } = route.params || {};
  const total = route.params?.total;

  const handleShowData = () => {
    Alert.alert(`Datos recibidos\nNombre: ${nombre || "N/A"}\nContador: ${total || "N/A"}`);
  };

  return (
    <View style={styles.container}>
      {nombre && <Text style={styles.text}>Hola, {nombre}</Text>}
      {total !== undefined && <Text style={styles.text}>Contador recibido: {total}</Text>}

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Home")}>
        <Text style={styles.buttonText}>Volver a Home</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={handleShowData}>
        <Text style={styles.buttonText}>Mostrar datos en Alert</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  button: { backgroundColor: "#8100D1", padding: 15, marginVertical: 10, borderRadius: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  text: { fontSize: 18, marginBottom: 10 }
});
