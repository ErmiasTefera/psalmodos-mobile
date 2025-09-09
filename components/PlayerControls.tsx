import { useEffect, useState } from "react";
import { View, TouchableOpacity, ActivityIndicator, Text } from "react-native";
import {
  SkipBack,
  Play,
  Pause,
  SkipForward,
} from "lucide-react-native";
import TrackPlayer, {
  usePlaybackState,
  State,
  useActiveTrack,
} from "react-native-track-player";
import useMezmurStore from "~/store/mezmur.store";

const PlayerControls = ({iconSize = 32, playButtonClass = 'w-16 h-16', containerClass = 'justify-between w-1/2', loaderSize="large"}) => {

  const [trackIndex, setTrackIndex] = useState(0);
  const playBackState = usePlaybackState();

  const activeTrack = useActiveTrack();

  const { currentCategoryMezmurs } = useMezmurStore();

  const refreshTrackIndex = async () => {
    const currentTrackIndex = await TrackPlayer.getActiveTrackIndex();
    setTrackIndex(currentTrackIndex || 0);
  };

  useEffect(() => {
    refreshTrackIndex();
  }, [activeTrack]);

  const togglePlayBack = async () => {
    if (activeTrack != null) {
      if (
        playBackState.state == State.Paused ||
        playBackState.state == State.Ready
      ) {
        await TrackPlayer.play();
      } else {
        await TrackPlayer.pause();
      }
    }
  };

  const skipToNext = async () => {
    if (trackIndex < currentCategoryMezmurs.length) {
      await TrackPlayer.skipToNext();
      TrackPlayer.play();
    }
  };

  const skipToPrevious = async () => {
    if (trackIndex > 0) {
      await TrackPlayer.skipToPrevious();
      TrackPlayer.play();
    }
  };

  const PlaybackIcon = () => {
    if (playBackState.state === State.Buffering || playBackState.state === State.Loading) {
      return <ActivityIndicator size='small' color="white" />;
    }
    if (playBackState.state === State.Playing) {
      return <Pause size={iconSize} color={"white"} />;
    }
    return <Play size={iconSize} color={"white"} fill={"#333"} />;
  };

  return (
    <View className={"flex-row items-center " + containerClass}>
      <TouchableOpacity onPress={() => skipToPrevious()}>
        <SkipBack size={iconSize} color={trackIndex > 0 ? "#333" : "gray"} />
      </TouchableOpacity>
      <TouchableOpacity
        className={"bg-gray-800 rounded-full items-center justify-center " + playButtonClass}
        onPress={() => togglePlayBack()}
      >
        <PlaybackIcon />
      </TouchableOpacity>
      <TouchableOpacity onPress={() => skipToNext()}>
        <SkipForward
          size={iconSize}
          color={trackIndex === (currentCategoryMezmurs.length - 1) ? "gray" : "#333"}
        />
      </TouchableOpacity>
    </View>
  );
};

export default PlayerControls;
