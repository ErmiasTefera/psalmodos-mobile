import { useNavigation } from "expo-router";

import { ScrollView, View, StyleSheet, Platform } from "react-native";
import { Text } from "@/components/ui/text";
import MusicPlayer from "../components/player";
import { useEffect, useState } from "react";
import { useActiveTrack } from "react-native-track-player";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { screenPadding } from "@/constants/tokens";
import { defaultStyles } from "@/styles";

export default function MezmurDetailScreen() {
  const navigation = useNavigation();
  const [mezmur, setMezmurDetail] = useState<any>({});
  const activeTrack = useActiveTrack();
  const { top } = useSafeAreaInsets();

  useEffect(() => {
      setMezmurDetail(activeTrack);
      navigation.setOptions({ title: activeTrack?.title });
  }, [activeTrack]);

  return (
    <View className="flex-1">
      <View style={styles.overlayContainer}>
        {Platform.OS === "ios" && <DismissPlayerSymbol />}
        <View
          className="flex-1"
          style={Platform.OS === "ios" ? { marginTop: top + 20, marginBottom: top } : {}}
        >
          {Platform.OS === "ios" && <Text className="text-gray-800 text-2xl underline">{mezmur?.title}</Text>}
 
          <View className="flex-1 border-1">
          <ScrollView>
            <Text className="text-xl">{mezmur?.lyrics}</Text>
          </ScrollView>
          </View>
          <SafeAreaView edges={["bottom"]} className="mt-4">
            <MusicPlayer />
          </SafeAreaView>
        </View>
      </View>
    </View>
  );
}

const DismissPlayerSymbol = () => {
  const { top } = useSafeAreaInsets();

  return (
    <View
      style={{
        position: "absolute",
        top: top + 8,
        left: 0,
        right: 0,
        flexDirection: "row",
        justifyContent: "center",
      }}
    >
      <View
        accessible={false}
        style={{
          width: 50,
          height: 8,
          borderRadius: 8,
          backgroundColor: "#000",
          opacity: 0.7,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  overlayContainer: {
    ...defaultStyles.container,
    paddingHorizontal: screenPadding.horizontal,
    backgroundColor: "rgb(255, 255, 255)",
  }
});
