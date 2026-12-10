import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";
import { convertNumToBrl } from "../convertBrl/convert.js";

export default function AddItemComponent({ saveItem, onClose }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [qtd, setQtd] = useState("");
  const [total, setTotal] = useState(0);

  function Save() {
    saveItem({
      name,
      price: Number(price),
      qtd: Number(qtd),
    });
  }

  useEffect(() => {
    setTotal(convertNumToBrl(Number(qtd) * Number(price)));
  }, [price, qtd]);

  return (
    <Modal transparent visible animationType="fade" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.CardItem}>
          <View style={styles.itemField}>
            <Text style={styles.label}>Nome do produto:</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholderTextColor="#888"
            />
          </View>

          <View style={styles.itemField}>
            <Text style={styles.label}>Preço do produto:</Text>
            <TextInput
              style={styles.input}
              value={price}
              onChangeText={setPrice}
              keyboardType="numeric"
              placeholderTextColor="#888"
            />
          </View>

          <View style={styles.itemField}>
            <Text style={styles.label}>Quantidade do produto:</Text>
            <TextInput
              style={styles.input}
              value={qtd}
              onChangeText={setQtd}
              keyboardType="numeric"
              placeholderTextColor="#888"
            />
          </View>

          <Text style={styles.totalPreview}>{total}</Text>

          {/* Área dos botões organizada */}
          <View style={styles.buttonsAction}>
            <Pressable
              style={({ pressed }) => [
                styles.buttonBase,
                styles.buttonCancel,
                pressed && styles.pressed,
              ]}
              onPress={onClose}
            >
              <Text style={styles.buttonCancelText}>Sair</Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.buttonBase,
                styles.buttonAdd,
                pressed && styles.pressed,
              ]}
              onPress={Save}
            >
              <Text style={styles.buttonConfirmText}>Salvar</Text>
            </Pressable>
          </View>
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
  CardItem: {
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
  itemField: {
    width: "100%",
    alignItems: "center",
    marginVertical: 5,
  },
  label: {
    fontSize: 17,
    marginBottom: 5,
    color: "#e5e5e5",
  },
  input: {
    width: "80%",
    maxWidth: 300,
    height: 40,
    backgroundColor: "#7a7a7ad3",
    borderWidth: 1,
    borderColor: "#1e1e1e",
    borderRadius: 8,
    color: "#ffffffe1",
    padding: 0,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  totalPreview: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#46e408",
    backgroundColor: "#222",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  
  // Estilo do container dos botões
  buttonsAction: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    maxWidth: 300,
    marginTop: 20,
    gap: 15, // Dá um espaço entre os dois botões
  },
  
  // Base para os dois botões ficarem do mesmo tamanho
  buttonBase: {
    flex: 1,
    height: 45,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#2e2e2e",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonCancel: {
    backgroundColor: "#444",
  },
  buttonCancelText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  buttonAdd: {
    backgroundColor: "#46e408",
  },

  buttonConfirmText: {
    color: "#111",
    fontSize: 16,
    fontWeight: "bold",
  },

  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },
});