import { View, Text, ScrollView, Pressable } from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Formateurs() {
  return (
    <ScrollView style={{ flex: 1, backgroundColor: "white" }}>
      
      {/* Formateur 1 */}
      <View style={{ flexDirection: "row", alignItems: "center", padding: 16, borderBottomWidth: 1, borderBottomColor: "#E5E7EB", gap: 12 }}>
        <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: "#CCFBF1", justifyContent: "center", alignItems: "center" }}>
          <Text style={{ color: "#0F766E", fontWeight: "bold", fontSize: 20 }}>AM</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Aïcha Moussa</Text>
          <Text style={{ color: "#6B7280" }}>Graphisme & UI Design</Text>
        </View>
        <Link href="/detail" asChild>
          <Pressable style={{ backgroundColor: "#0F766E", paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 }}>
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 12 }}>Voir Profil</Text>
          </Pressable>
        </Link>
      </View>

      {/* Formateur 2 */}
      <View style={{ flexDirection: "row", alignItems: "center", padding: 16, borderBottomWidth: 1, borderBottomColor: "#E5E7EB", gap: 12 }}>
        <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: "#FEF3C7", justifyContent: "center", alignItems: "center" }}>
          <Text style={{ color: "#F59E0B", fontWeight: "bold", fontSize: 20 }}>IB</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Ibrahim Saley</Text>
          <Text style={{ color: "#6B7280" }}>Montage Vidéo & Motion</Text>
        </View>
        <Link href="/detail" asChild>
          <Pressable style={{ backgroundColor: "#0F766E", paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 }}>
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 12 }}>Voir Profil</Text>
          </Pressable>
        </Link>
      </View>

      {/* Formateur 3 */}
      <View style={{ flexDirection: "row", alignItems: "center", padding: 16, borderBottomWidth: 1, borderBottomColor: "#E5E7EB", gap: 12 }}>
        <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: "#E0E7FF", justifyContent: "center", alignItems: "center" }}>
          <Text style={{ color: "#4F46E5", fontWeight: "bold", fontSize: 20 }}>HG</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>Hamidou Garba</Text>
          <Text style={{ color: "#6B7280" }}>Community Management</Text>
        </View>
        <Link href="/detail" asChild>
          <Pressable style={{ backgroundColor: "#0F766E", paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 }}>
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 12 }}>Voir Profil</Text>
          </Pressable>
        </Link>
      </View>

    </ScrollView>
  );
}
