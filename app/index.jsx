import { useRouter } from "expo-router";
import { Image, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const logo = require("../assets/images/dinetimelogo.png");
export default function Index() {
  const router = useRouter();
  return (
    <SafeAreaView className="bg-[#2b2b2b]">
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <View>
          <Image
            source={logo}
            className="w-48 h-48 mx-10 mt-20"/>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
