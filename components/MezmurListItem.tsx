import { ActivityIndicator, TouchableOpacity, View } from "react-native";
import { Text } from "@/components/ui/text";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Pause } from "lucide-react-native";
import { router } from "expo-router";
import TrackPlayer, {
  State,
  usePlaybackState,
} from "react-native-track-player";
import { formatDuration } from "~/lib/utils";
import useMezmurStore from "@/store/mezmur.store";
import { useCurrentTrack } from "@/hooks/useTrackPlayerEvents";
import Feather from "@expo/vector-icons/Feather";
import { Mezmur } from "~/models/mezmur.model";

export default function MezmurListItem({
  item,
  showDownload,
}: {
  item: Mezmur;
  showDownload?: boolean;
}) {
  const playBackState = usePlaybackState();
  const currentTrack = useCurrentTrack();
  const { currentCategoryMezmurs, togglePlayState, saveMezmurFile } = useMezmurStore();
  const [downloadState, setDownloadState] = React.useState({
    isDownloading: false,
    isDownloaded: false,
  });

  const PlaybackIcon = () => {
    if (currentTrack && currentTrack.id === item.id) {
      if (
        playBackState.state === State.Buffering ||
        playBackState.state === State.Loading
      ) {
        return <ActivityIndicator size="small" color="white" />;
      }
      if (playBackState.state === State.Playing) {
        return <Pause color={"white"} />;
      }
    }
    return <Play color={"white"} fill={"#333"} />;
  };

  const handleTogglePlay = async () => {
    const currentItemIndex = currentCategoryMezmurs.findIndex(
      (mezmur) => mezmur.id === item.id
    );
    const currentTrack = await TrackPlayer.getActiveTrack();
    
    if (item.id === currentTrack?.id) {
      if (playBackState.state === State.Playing) {
        await TrackPlayer.pause();
      } else {
        await TrackPlayer.play();
      }
    } else {
      await TrackPlayer.skip(currentItemIndex);
      await TrackPlayer.play();
    }

    togglePlayState(item);
  };

  const handleDownload = () => {
    setDownloadState({ isDownloading: true, isDownloaded: false });
    saveMezmurFile(item.id, item)
      .then(() => {
        setDownloadState({ isDownloading: false, isDownloaded: true });
      })
      .catch(() => {
        setDownloadState({ isDownloading: false, isDownloaded: false });
      });
  };

  const handleNavigateToMezmurDetail = async () => {
    const mezmurIndex = currentCategoryMezmurs.findIndex((mezmur) => mezmur.id === item.id );
    const currentTrackIndex = await TrackPlayer.getActiveTrackIndex();
      
      // if the current track is not the same as the current item
    if (mezmurIndex !== -1 && currentTrackIndex !== mezmurIndex) {
      await TrackPlayer.skip(mezmurIndex);
      await TrackPlayer.play();
    }
    // navigate to the mezmur detail
    router.push({
      pathname: "/mezmur-detail",
    });
  };

  return (
    <Card className="w-full mt-2">
      <CardContent className="flex flex-row gap-3 p-3 items-center w-full">
        <TouchableOpacity
          className={"bg-black rounded-full p-3"}
          onPress={() => handleTogglePlay()}
        >
          <PlaybackIcon />
        </TouchableOpacity>

        <View className="flex flex-1">
          <View className="flex flex-row justify-between w-full items-center">
            <TouchableOpacity
            className="flex-1"
              onPress={() => handleNavigateToMezmurDetail()}>
              <View className="flex gap-1">
                <Text className="font-bold">{item.title}</Text>
                <Text className="text-gray-500">{formatDuration(item.duration)}</Text>
              </View>
            </TouchableOpacity>
           
            {showDownload && !item.isDownloaded && (
              <TouchableOpacity onPress={() => handleDownload()}>
                {!downloadState.isDownloaded && !downloadState.isDownloading && <Feather name="download-cloud" size={22} color="gray" />}
                {downloadState.isDownloading && <ActivityIndicator size="small" color="gray" />}
              </TouchableOpacity>
            )}
          </View>
        </View>
      </CardContent>
    </Card>
  );
}
