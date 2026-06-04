import { Text, View } from "react-native";

export default function Favorites() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22 }}>❤️ Favorites</Text>
      <Text>No saved songs yet.</Text>
    </View>
  );
}