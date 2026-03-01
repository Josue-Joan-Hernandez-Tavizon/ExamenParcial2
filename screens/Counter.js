import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Counter({ navigation }) {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.counterText}>Contador: {count}</Text>

      <TouchableOpacity style={styles.buttonSecondary} onPress={() => setCount(count + 1)}>
        <Text style={styles.buttonText}>Sumar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonSecondary} onPress={() => setCount(count - 1)}>
        <Text style={styles.buttonText}>Restar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonSecondary} onPress={() => setCount(0)}>
        <Text style={styles.buttonText}>Reiniciar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("ExampleEvent", { total: count })}
      >
        <Text style={styles.buttonText}>Enviar contador a Eventos</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonSecondary}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.buttonText}>Volver a Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  buttonSecondary: { backgroundColor: "#FFA47F", padding: 15, marginVertical: 10, borderRadius: 8 },
  button: { backgroundColor: "#8100D1", padding: 15, marginVertical: 10, borderRadius: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  counterText: { fontSize: 18, marginBottom: 20 }
});