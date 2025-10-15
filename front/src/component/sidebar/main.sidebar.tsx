import { View, Text, Pressable } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Entypo from "@expo/vector-icons/Entypo";

import { RootState } from "../../store/main.store";
import { useSelector } from "react-redux";

import { useDispatch } from "react-redux";
import { SetThemeDark, SetThemeLight } from "../../store/slices/theme.slice";

export default function SideBar() {
  const theme:string = useSelector((state: RootState) => state.theme.theme);

  const dispatch = useDispatch();

  return (
    <View className=" flex-1 ">
      <View className=" h-24 w-full  flex-row">
        <View className=" w-48">
          <View></View>
          <View></View>
          <View></View>
        </View>
        <View className=" flex-1 flex justify-center items-center ">
          {theme === "light" ? (
            <Pressable
              onPress={() => {
                dispatch(SetThemeDark());
              }}
            >
              <View>
                <MaterialIcons name="dark-mode" size={32} color="black" />
              </View>
            </Pressable>
          ) : (
            <Pressable
              onPress={() => {
                dispatch(SetThemeLight());
              }}
            >
              <View>
                <Entypo name="light-up" size={32} color="white" />
              </View>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}
