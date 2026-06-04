import { router } from "expo-router";
import { Pressable, Text, TextInput, View } from "react-native";

export default function Login() {
  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Login</Text>

      <TextInput placeholder="Email" style={{ borderWidth: 1, marginBottom: 10, padding: 10 }} />
      <TextInput placeholder="Password" secureTextEntry style={{ borderWidth: 1, marginBottom: 10, padding: 10 }} />

      <Pressable
        onPress={() => router.replace("/home")}
        style={{ backgroundColor: "black", padding: 12 }}
      >
        <Text style={{ color: "white", textAlign: "center" }}>Login</Text>
      </Pressable>

      <Pressable onPress={() => router.push("/register")}>
        <Text style={{ marginTop: 10 }}>Create Account</Text>
      </Pressable>
    </View>
  );
}