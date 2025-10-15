import { Button, View } from "react-native";
import { Storage } from "../internal.storage/storage.main";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";


const OnBordaring=()=>{
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

    const InitApp=()=>{
        Storage.AddItemStorage(`theme`,`light`);
        Storage.AddItemStorage(`language`,`ar`);
        Storage.AddItemStorage(`initapp`,`true`);
        navigation.navigate(`Home`);
        
    }
    return(
    
     <View className="flex-1 ">
        <View className="bg-blue-500 rounded-lg overflow-hidden mt-12 w-12">
                <Button onPress={()=>{InitApp()}} title="Done" color="white" />
        </View>

     </View>

    
    )
}

export default OnBordaring;