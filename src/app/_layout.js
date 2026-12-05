import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        title: "My tech teacher",
        headerStyle: { backgroundColor: "#008000" },
        headerTintColor: "white",
      }}
    />
  );
}
