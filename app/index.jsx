import { Redirect, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { images } from "../constants";
import {
  Image,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "../components/CustomButton";
import { useGlobalContext } from "../context/GlobalProvider";

export default function App() {
  const { isLoading, isLogged } = useGlobalContext();

  // Shrink the artwork on short screens so the button stays in view.
  const { height } = useWindowDimensions();
  const cardsHeight = Math.max(140, Math.min(298, height - 430));
  const logoHeight = height < 700 ? 56 : 84;

  if (!isLoading && isLogged) return <Redirect href="/home" />;

  return (
    <SafeAreaView className="bg-primary h-full">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="w-full flex-1 items-center justify-center px-4 py-6">
          <Image
            source={images.logo}
            className="w-[130px]"
            style={{ height: logoHeight }}
            resizeMode="contain"
          />
          <Image
            source={images.cards}
            className="max-w-[300px] w-full"
            style={{ height: cardsHeight }}
            resizeMode="contain"
          />
          <View className="relative mt-5">
            <Text className="text-3xl font-bold text-center text-white">
              Discover Endless Possibilities with{" "}
              <Text className="text-secondary-200">Aora</Text>
            </Text>

            <Image
              source={images.path}
              className="absolute w-[136px] h-[15px] -bottom-2 -right-8"
              resizeMode="contain"
            />
          </View>
          <Text className="text-sm font-pregular text-gray-100 mt-5 text-center">
            Where Creativity Meets Innovation: Embark on a Journey of Limitless
            Exploration with Aora
          </Text>

          <CustomButton
            title="Continue with Email"
            handlePress={() => router.push("/sign-in")}
            containerStyles="w-full mt-6"
          />
        </View>
      </ScrollView>

      <StatusBar backgroundColor="#161622" style="light" />
    </SafeAreaView>
  );
}
