import { FlatList, View } from "react-native";
import React, { useEffect } from "react";
import MezmurListItem from "@/components/MezmurListItem";
import TrackPlayer, { usePlaybackState } from "react-native-track-player";
import { useLocalSearchParams, useNavigation } from "expo-router";
import { useNavigationSearch } from "@/hooks/useNavigationSearch";
import useMezmurStore from "@/store/mezmur.store";
import useCategoryStore from "@/store/category.store";
import FloatingTrackControl from "./floating-track-control";



export default function MezmurList() {
  const { title, id } = useLocalSearchParams();
  const navigation = useNavigation();
  const playBackState = usePlaybackState();

  const {
    handlePlaybackStateChange,
    filterMezmursByCategory,
    currentCategoryMezmurs,
    mezmurList,
  } = useMezmurStore();
  const { selectedCategory } = useCategoryStore();

  const search = useNavigationSearch({
    searchBarOptions: {
      placeholder: "Search Mezmur",
    },
  });

  useEffect(() => {
    filterMezmursByCategory("");
  }, []);

  useEffect(() => {
    if (title) {
      navigation.setOptions({ title: title });
    }
  }, [title, navigation]);

  useEffect(() => {
    TrackPlayer.getActiveTrackIndex().then((index) => {
      handlePlaybackStateChange(playBackState, index);
    });
  }, [playBackState]);

  return (
    <View className="flex-1">
      <View className="flex-1 p-2 pb-0">
      <FlatList
        contentInsetAdjustmentBehavior="automatic"
        data={currentCategoryMezmurs}
        renderItem={({ item }) => <MezmurListItem item={item} key={item.id} showDownload={true} />}
      />
      </View>
      <View className="px-1"><FloatingTrackControl /></View>
    </View>
  );
}
