import { useState } from "react";
import { View, Text, Pressable, TextInput, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Detail() {
 
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const envoyerMessage = () => {
    if (message === "") {
      Alert.alert("Erreur", "Veuillez écrire un message avant d'envoyer.");
      return;
    }
    Alert.alert("Succès", "Votre message a bien été envoyé au formateur !");
    setMessage(""); 
    setShowForm(false); 
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB", padding: 24 }}>
      
      <View style={{ alignItems: "center", marginTop: 20 }}>
        <View style={{ width: 120, height: 120, borderRadius: 60, backgroundColor: "#CCFBF1", justifyContent: "center", alignItems: "center", borderWidth: 4, borderColor: "white" }}>
          <Text style={{ color: "#0F766E", fontWeight: "bold", fontSize: 40 }}>AM</Text>
        </View>
        <Text style={{ fontSize: 26, fontWeight: "bold", marginTop: 16 }}>Aïcha Moussa</Text>
        <Text style={{ color: "#6B7280", fontSize: 16 }}>Graphisme & UI Design</Text>
        <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
          <Ionicons name="star" size={20} color="#F59E0B" />
          <Text style={{ fontWeight: "bold" }}>4.9 (120 avis)</Text>
        </View>
      </View>

      <View style={{ marginTop: 24, backgroundColor: "white", padding: 16, borderRadius: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 8 }}>À propos</Text>
        <Text style={{ color: "#4B5563", lineHeight: 22 }}>
          Experte en design graphique avec plus de 5 ans d'expérience. Spécialisée dans la création de logos et maquettes d'applications mobiles.
        </Text>
      </View>

      {showForm && (
        <View style={{ marginTop: 20, backgroundColor: "white", padding: 16, borderRadius: 12, borderWidth: 1, borderColor: "#E5E7EB" }}>
          <Text style={{ fontSize: 16, fontWeight: "bold", marginBottom: 10 }}>Envoyer un message</Text>
          <TextInput
            style={{
              height: 80,
              borderWidth: 1,
              borderColor: "#D1D5DB",
              borderRadius: 8,
              padding: 10,
              textAlignVertical: "top", 
              marginBottom: 10,
            }}
            placeholder="Écrivez votre demande ici..."
            multiline={true}
            value={message}
            onChangeText={setMessage}
          />
          <View style={{ flexDirection: "row", gap: 10 }}>
            <Pressable
              onPress={() => setShowForm(false)}
              style={{ flex: 1, backgroundColor: "#E5E7EB", padding: 12, borderRadius: 8, alignItems: "center" }}
            >
              <Text style={{ color: "#374151", fontWeight: "bold" }}>Annuler</Text>
            </Pressable>
            <Pressable
              onPress={envoyerMessage}
              style={{ flex: 1, backgroundColor: "#0F766E", padding: 12, borderRadius: 8, alignItems: "center" }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>Envoyer</Text>
            </Pressable>
          </View>
        </View>
      )}

      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <Text style={{ color: "#6B7280" }}>Tarif horaire</Text>
          <Text style={{ fontSize: 24, fontWeight: "bold", color: "#0F766E" }}>15 000 FCFA</Text>
        </View>
        
        <Pressable 
          onPress={() => setShowForm(!showForm)}
          style={{ height: 56, backgroundColor: "#0F766E", borderRadius: 12, justifyContent: "center", alignItems: "center", flexDirection: "row", gap: 8 }}
        >
          <Ionicons name={showForm ? "close-circle" : "chatbubble-ellipses"} size={24} color="white" />
          <Text style={{ color: "white", fontWeight: "bold", fontSize: 18 }}>
            {showForm ? "Fermer le formulaire" : "Contacter le formateur"}
          </Text>
        </Pressable>
      </View>

    </View>
  );
}