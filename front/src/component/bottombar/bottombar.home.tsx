import { View } from "react-native";


const BottomBarHome=()=>{
    return(
        <View className={`bg-blue-400 h-14 flex-row`}>
            <View className={`bg-red-100 flex-1`}></View>
            <View className={`bg-red-300 flex-1`}></View>
            <View className={`bg-red-500 flex-1`}></View>
            <View className={`bg-red-700 flex-1`}></View>
            <View className={`bg-red-900 flex-1`}></View>
        </View>
    )
}
export default BottomBarHome;