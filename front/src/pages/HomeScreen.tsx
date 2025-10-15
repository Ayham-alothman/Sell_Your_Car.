import { Text, View, TouchableWithoutFeedback, Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import TopbarHome from "../component/topbar/topbar.home";
import BottomBarHome from "../component/bottombar/bottombar.home";
import { useEffect, useRef } from "react";

import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store/main.store";

import { closesidebar } from "../store/slices/sidebar.show.slice";
import { Storage } from "../internal.storage/storage.main";

import { setTheme } from "../functions/mode.color/theme.mode";

import SideBar from "../component/sidebar/main.sidebar";

const HomeScreen = () => {
  const sidebarShow = useSelector(
    (state: RootState) => state.sidebarshow.isOpen
  );
  
  const dispatch = useDispatch<AppDispatch>();

  const sidebarOpacity = useRef(new Animated.Value(0)).current;
  const sidebarTranslateX = useRef(new Animated.Value(-1000)).current;

  useEffect(() => {
    if (sidebarShow) {
      // Open sidebar animation
      Animated.parallel([
        Animated.timing(sidebarOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(sidebarTranslateX, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Close sidebar animation
      Animated.parallel([
        Animated.timing(sidebarOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(sidebarTranslateX, {
          toValue: -1000,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [sidebarShow]);

  const handleCloseSidebar = () => {
    if (sidebarShow) {
      dispatch(closesidebar());
    }
  };

  const sidebarAnimatedStyle = {
    opacity: sidebarOpacity,
    transform: [{ translateX: sidebarTranslateX }],
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View className="flex-1 flex">
        <Animated.View
          className={`${setTheme()}   absolute left-0 top-0 h-full w-2/3 z-20 flex `}
          style={sidebarAnimatedStyle}
        >
          <SideBar/>
        </Animated.View>

        <TouchableWithoutFeedback
          onPress={handleCloseSidebar}
          disabled={!sidebarShow}
        >
          <View className={`h-full w-full  z-10 flex`}>
            <TopbarHome />
            <View className="flex-1 ">
              
            </View>
            <BottomBarHome />
          </View>
        </TouchableWithoutFeedback>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
