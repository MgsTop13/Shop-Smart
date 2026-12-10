import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";
import { convertNumToBrl, convertBrlToNum } from "../convertBrl/convert.js";

export default function Limit({ saveValue, limit2, onClose }) {
  const [limit, setLimit] = useState(
    limit2 ? String(convertBrlToNum(limit2)) : ""
  );

  function Save() {
    const n = Number(String(limit).replace(",", "."));
    saveValue(isNaN(n) ? 0 : n);
  }


  return (
    <Modal transparent visible animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.limit}>
          <Text style={styles.title}>Digite o limite:</Text>

          <TextInput
            style={styles.input}
            value={limit}
            onChangeText={setLimit}
            keyboardType="numeric"
            placeholderTextColor="#cccccc"
            placeholder="0"
          />

          <Text style={styles.currentLimit}>
            Limite atual: {limit2 ? convertNumToBrl(limit2) : "Nenhum inserido"}
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.limitButton,
              pressed && styles.pressed,
            ]}
            onPress={Save}
          >
            <Text style={styles.buttonText}>Salvar Limite</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  limit: {
   backgroundColor: "#3a3a3ad3",
    width: "90%",
    maxWidth: 400,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#ee8a2d",
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: "center",
    gap: 20,
    // sombra
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
  },
  title: {
    fontSize: 24,
    color: "#e5e5e5",
    marginBottom: 10,
    textAlign: "center",
  },
  input: {
    width: "80%",
    maxWidth: 250,
    height: 40,
    backgroundColor: "#7a7a7ad3",
    borderWidth: 1,
    borderColor: "#1e1e1e",
    borderRadius: 8,
    color: "#ffffff",
    padding: 0,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  currentLimit: {
    fontSize: 15,
    color: "#e5e5e5",
    textAlign: "center",
  },
  limitButton: {
      backgroundColor: "#46e408",
    width: "50%",
    maxWidth: 170,
    height: 40,
    borderRadius: 12,
    borderWidth: 1.9,
    borderColor: "#2e2e2e",
    marginTop: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#111",
    fontSize: 16,
    fontWeight: "bold",
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
});