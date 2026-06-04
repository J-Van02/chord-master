import { router } from "expo-router";
import {
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View
} from "react-native";

import { COLORS } from "./constants/colors";
import { songs } from "./data/songs";

import { useState } from "react";


export default function Home(){

const [search,setSearch] = useState("");

const filteredSongs = songs.filter(song =>
song.title.toLowerCase()
.includes(search.toLowerCase())
);


return (

<View
style={{
flex:1,
backgroundColor:COLORS.cream,
padding:20
}}
>


<Text
style={{
fontSize:30,
fontWeight:"bold",
color:COLORS.darkBrown
}}
>
🎸 Chord Master
</Text>


<TextInput

placeholder="Search songs..."

value={search}

onChangeText={setSearch}

style={{
marginTop:20,
backgroundColor:"white",
padding:15,
borderRadius:15
}}

/>



<Text
style={{
fontSize:20,
marginTop:25,
color:COLORS.darkBrown
}}
>
🔥 Popular Artists
</Text>


<ScrollView horizontal>

{
["Ed Sheeran",
"Taylor Swift",
"OPM Artists",
"Bruno Mars"].map((artist)=>(

<View
key={artist}
style={{
backgroundColor:COLORS.brown,
padding:15,
borderRadius:20,
marginRight:10
}}
>

<Text
style={{
color:"white"
}}
>
{artist}
</Text>

</View>

))
}

</ScrollView>



<Text
style={{
fontSize:20,
marginTop:25,
color:COLORS.darkBrown
}}
>
🎵 Trending Songs
</Text>


<FlatList

data={filteredSongs}

keyExtractor={(item)=>item.id}

renderItem={({item})=>(


<Pressable

onPress={()=>router.push(`/song/${item.id}`)}

style={{

backgroundColor:"white",
padding:18,
marginTop:10,
borderRadius:15

}}

>


<Text
style={{
fontSize:20,
fontWeight:"bold",
color:COLORS.darkBrown
}}
>
{item.title}
</Text>


<Text>
{item.artist}
</Text>


<Text
style={{
marginTop:5,
color:COLORS.brown
}}
>
❤️ Favorite   🕒 Recent
</Text>


</Pressable>


)}

/>


</View>

)

}