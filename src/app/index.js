import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Index() {
  return (
    <View style={styles.container}>
      {/* Logo / En-tête */}
      <View style={styles.header}>
        <Ionicons name="laptop-outline" size={80} color="#0F766E" />
        <Text style={styles.titre}>My Tech Teacher</Text>
        <Text style={styles.sousTitre}>Apprenez le digital avec les meilleurs</Text>
      </View>

      {/* Menu de navigation */}
      <View style={styles.menu}>
        <Link href="/formateurs" asChild>
          <Pressable style={styles.bouton}>
            <Ionicons name="people" size={24} color="white" />
            <Text style={styles.texteBouton}>Voir les Formateurs</Text>
          </Pressable>
        </Link>

        <Link href="/services" asChild>
          <Pressable style={styles.bouton}>
            <Ionicons name="briefcase" size={24} color="white" />
            <Text style={styles.texteBouton}>Nos Services</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F0FDFA",
    padding: 24,
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  titre: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#0F766E",
    marginTop: 16,
  },
  sousTitre: {
    fontSize: 16,
    color: "#374151",
    marginTop: 8,
  },
  menu: {
    gap: 16,
  },
  bouton: {
    backgroundColor: "#0F766E",
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  texteBouton: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});


