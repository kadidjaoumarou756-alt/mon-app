import { View, Text, Pressable, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";

export default function Detail() {
  return (
    <View style={{ flex: 1, backgroundColor: "#F9FAFB", padding: 24 }}>
      
      {/* En-tête du profil */}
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

      {/* Bio et compétences */}
      <View style={{ marginTop: 24, backgroundColor: "white", padding: 16, borderRadius: 12 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 8 }}>À propos</Text>
        <Text style={{ color: "#4B5563", lineHeight: 22 }}>
          Experte en design graphique avec plus de 5 ans d'expérience. Spécialisée dans la création de logos, chartes graphiques et maquettes d'applications mobiles.
        </Text>
      </View>

      {/* Tarif et bouton de contact */}
      <View style={{ flex: 1, justifyContent: "flex-end" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <View>
            <Text style={{ color: "#6B7280" }}>Tarif horaire</Text>
            <Text style={{ fontSize: 24, fontWeight: "bold", color: "#0F766E" }}>15 000 FCFA</Text>
          </View>
        </View>
        
        <Pressable style={{ height: 56, backgroundColor: "#0F766E", borderRadius: 12, justifyContent: "center", alignItems: "center", flexDirection: "row", gap: 8 }}>
          <Ionicons name="chatbubble-ellipses" size={24} color="white" />
          <Text style={{ color: "white", fontWeight: "bold", fontSize: 18 }}>Contacter le formateur</Text>
        </Pressable>
      </View>

    </View>
  );
}
