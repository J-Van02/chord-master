import { Text, TextInput, View } from "react-native";

export default function Search() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <TextInput
        placeholder="Search songs or artists..."
        style={{ borderWidth: 1, padding: 10 }}
      />
      <Text style={{ marginTop: 20 }}>Search results will appear here</Text>
    </View>
  );
}