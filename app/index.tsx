import { Link } from "expo-router";
import { Text, View } from "react-native";
import 'react-native-reanimated';
import "./globals.css";


export default function Index() {
  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-5xl text-dark-200 font-bold">Farm Guru</Text>
      <Link href="/onbording">onboarding</Link>
      <Link href={{pathname:"/movie/[id]", params: {id:"avengers"}}}>Avengers movie</Link>
      
    </View>
  );
}
