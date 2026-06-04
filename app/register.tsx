import { router } from "expo-router";
import { Pressable, Text, TextInput, View } from "react-native";

export default function Register() {
  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Register</Text>

      <TextInput placeholder="Name" style={{ borderWidth: 1, marginBottom: 10, padding: 10 }} />
      <TextInput placeholder="Email" style={{ borderWidth: 1, marginBottom: 10, padding: 10 }} />
      <TextInput placeholder="Password" secureTextEntry style={{ borderWidth: 1, marginBottom: 10, padding: 10 }} />

      <Pressable
        onPress={() => router.replace("/home")}
        style={{ backgroundColor: "black", padding: 12 }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>Register</Text>
      </Pressable>
    </View>
  );
}