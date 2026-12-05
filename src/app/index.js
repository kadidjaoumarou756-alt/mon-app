import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F0FDFA",
        padding: 24,
        justifyContent: "center",
      }}
    >
      <View style={{ alignItems: "center", marginBottom: 40 }}>
        <Ionicons name="laptop-outline" size={80} color="#0F766E" />
        
        <Text
          style={{
            fontSize: 32,
            fontWeight: "bold",
            color: "#0F766E",
            marginTop: 16,
          }}
        >
          My Tech Teacher
        </Text>
        
        <Text
          style={{
            fontSize: 16,
            color: "#374151",
            marginTop: 8,
          }}
        >

        </Text>
      </View>

      <View style={{ gap: 16 }}>
        <Link href="/formateurs" asChild>
          <Pressable
            style={{
              backgroundColor: "#0F766E",
              padding: 16,
              borderRadius: 12,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <Ionicons name="people" size={24} color="white" />
            <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>
              Voir les Formateurs
            </Text>
          </Pressable>
        </Link>

        <Link href="/services" asChild>
          <Pressable
            style={{
              backgroundColor: "#0F766E",
              padding: 16,
              borderRadius: 12,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <Ionicons name="briefcase" size={24} color="white" />
            <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>
              Nos Services
            </Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}