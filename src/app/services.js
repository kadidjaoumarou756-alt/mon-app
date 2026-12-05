import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Services() {
  return (
    <View style={{ flex: 1, backgroundColor: "#F3F4F6", padding: 16 }}>
      
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 16, marginTop: 20 }}>
        Nos Domaines de Formation
      </Text>

      <View style={{ flex: 1, gap: 16 }}>
        
        {/* Service 1 : Graphisme */}
        <View style={{ flex: 1, backgroundColor: "white", borderRadius: 12, padding: 20, justifyContent: "center", alignItems: "center", elevation: 3 }}>
          <Ionicons name="color-palette" size={50} color="#0F766E" />
          <Text style={{ fontSize: 20, fontWeight: "bold", marginTop: 12 }}>Graphisme</Text>
          <Text style={{ color: "#6B7280", textAlign: "center", marginTop: 4 }}>Logos, chartes graphiques, affiches, UI Design</Text>
        </View>

        {/* Service 2 : Montage Vidéo */}
        <View style={{ flex: 1, backgroundColor: "white", borderRadius: 12, padding: 20, justifyContent: "center", alignItems: "center", elevation: 3 }}>
          <Ionicons name="videocam" size={50} color="#F59E0B" />
          <Text style={{ fontSize: 20, fontWeight: "bold", marginTop: 12 }}>Montage Vidéo</Text>
          <Text style={{ color: "#6B7280", textAlign: "center", marginTop: 4 }}>Montage, motion design, sous-titrage, effets spéciaux</Text>
        </View>

        {/* Service 3 : Community Management */}
        <View style={{ flex: 1, backgroundColor: "white", borderRadius: 12, padding: 20, justifyContent: "center", alignItems: "center", elevation: 3 }}>
          <Ionicons name="phone-portrait" size={50} color="#4F46E5" />
          <Text style={{ fontSize: 20, fontWeight: "bold", marginTop: 12 }}>Community Management</Text>
          <Text style={{ color: "#6B7280", textAlign: "center", marginTop: 4 }}>Gestion des réseaux sociaux, stratégie de contenu</Text>
        </View>

      </View>
    </View>
  );
}
