import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function MoviesFavScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Mis películas favoritas</Text>

      <Image style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT23rGBSVL7706wWiT59oKfUy9BRW0pf9xE_g&s" }} />
      <Image style={styles.image} source={{ uri: "https://static.wikia.nocookie.net/doblaje/images/7/78/IlbuonoIlbruttoIlcattivo1966Poster.png/revision/latest?cb=20230429183039&path-prefix=es" }} />
      <Image style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIImDEWICSce6lb0pDUldSTQNs-ECqoUuZIg&s" }} />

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
  image: { width: 200, height: 300, marginVertical: 10, borderRadius: 10 },
  button: { backgroundColor: "#FF2D55", padding: 15, marginVertical: 10, borderRadius: 8 },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" }
});