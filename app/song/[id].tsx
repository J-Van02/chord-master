import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text } from "react-native";
import { songs } from "../data/songs";

export default function SongPage() {
  const { id } = useLocalSearchParams();
  const song = songs.find((s) => s.id === id);

  if (!song) return <Text>Song not found</Text>;

  return (
    <ScrollView style={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>
        {song.title}
      </Text>
      <Text style={{ marginBottom: 20 }}>{song.artist}</Text>

      <Text style={{ fontSize: 18, lineHeight: 30 }}>
        {song.chords}
      </Text>
    </ScrollView>
  );
}