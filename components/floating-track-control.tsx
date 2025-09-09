import { View, Text, TouchableOpacity, useColorScheme } from "react-native";
import { Music } from "lucide-react-native";

import { useActiveTrack } from "react-native-track-player";
import { router } from "expo-router";
import PlayerControls from "~/components/PlayerControls";
import { Colors } from "~/constants/Colors";

const FloatingTrackControl = () => {
  const activeTrack = useActiveTrack();

  const colorScheme = useColorScheme();

  // Navigate to Track Details
  const goToTrackDetails = () => {
    router.push({
      pathname: "/mezmur-detail",
    });
  };

  return (
    <TouchableOpacity onPress={goToTrackDetails} activeOpacity={0.8}>
      <View
      className="flex-row items-center bg-zinc-300 shadow-md rounded-xl p-3 w-full">
        {/* Music Icon using Lucide */}
        <View className="w-8 h-8 bg-gray-100 rounded-lg items-center justify-center">
          <Music size={16} color="gray" />
        </View>
        
        {/* Track Name */}
        <Text className="text-gray-800 text-lg ml-3 flex-1">{activeTrack?.title}</Text> 

        {/* Controls */}
        <PlayerControls iconSize={20} playButtonClass="w-10 h-10" containerClass="gap-4" loaderSize="small"/>
      </View>
    </TouchableOpacity>
  );
};

export default FloatingTrackControl;
