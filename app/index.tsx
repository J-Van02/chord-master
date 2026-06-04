import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 28, fontWeight: "bold" }}>
        Chord Master 🎸
      </Text>

      <Pressable
        onPress={() => router.push("/login")}
        style={{ marginTop: 20, padding: 12, backgroundColor: "black" }}
      >
        <Text style={{ color: "white" }}>Get Started</Text>
      </Pressable>
    </View>
  );
}