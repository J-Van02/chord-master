import { Pressable, Text, View } from "react-native";

export default function Settings() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22 }}>Settings</Text>

      <Text>Edit Profile</Text>
      <Text>Change Password</Text>
      <Text>Dark Mode</Text>

      <Pressable style={{ marginTop: 20 }}>
        <Text style={{ color: "red" }}>Logout</Text>
      </Pressable>
    </View>
  );
}