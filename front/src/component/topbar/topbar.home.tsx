import { View, Text, TouchableOpacity } from "react-native";
import { AppDispatch } from "../../store/main.store";
import { useDispatch } from "react-redux";
import { opensidebar } from "../../store/slices/sidebar.show.slice";

import { setTheme } from "../../functions/mode.color/theme.mode";
import { setText } from "../../functions/mode.color/text.light";

import FontAwesome from '@expo/vector-icons/FontAwesome';
import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const TopbarHome = () => {
  
  const dispatch = useDispatch<AppDispatch>();
  const handleOpenSidebar = () => {
    dispatch(opensidebar());
  };

  return (
    <View className={`flex-row justify-between h-12 ${setTheme()}`}>
      <TouchableOpacity
        onPress={handleOpenSidebar}
        className="justify-center px-4 w-16   "
      >
        <Text className={`${setText()} text-3xl w-12 font-bold`}>☰</Text>
      </TouchableOpacity>
      <View className={`flex-row flex-1 `}>
        <View className="w-12  flex justify-center items-center"><Text className={`${setText()}`}><Ionicons name="notifications" size={30}  /></Text></View>
        <View className="w-12  flex justify-center items-center"><Text className={`${setText()}`}><MaterialIcons name="support-agent" size={30}  /></Text></View>
      </View>
      <View className={`w-16  flex justify-center items-center`}><Text className={`${setText()}`}><FontAwesome  name="search" size={30}  /></Text></View>

    </View>
  );
};

export default TopbarHome;
