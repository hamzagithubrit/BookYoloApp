// screens/ScanScreen.js
import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function ScanScreen({ navigation }) {
  const [link, setLink] = useState("");

  const handleScan = () => {
    navigation.navigate("ScanResult", {
      scanData: {
        link: link,
        status: "Success",
        analysis: "Mock analysis completed.",
      },
    });
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Paste Airbnb link"
        value={link}
        onChangeText={setLink}
      />
      <TouchableOpacity style={styles.button} onPress={handleScan}>
        <Text style={styles.buttonText}>Scan</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  input: { borderWidth: 1, padding: 10, marginBottom: 20, borderRadius: 8 },
  button: { backgroundColor: "#007bff", padding: 12, borderRadius: 8 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "bold" },
});