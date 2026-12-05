import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        title: "Etudient de l'IAT",
        headerStyle: { backgroundColor: "#008000" },
        headerTintColor: "white",
      }}
    />
  );
}
