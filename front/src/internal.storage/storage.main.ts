import * as SecureStore from "expo-secure-store";

export const Storage = {
  AddItemStorage: (key: string, value: string) => {
    SecureStore.setItem(key, value);
    return true
  },
  GetElement: (key: string) => {
    const value= SecureStore.getItem(key);
    if(value){return value}
    else{return false}
  },
  DeleteElement: async(key: string) => {
    try{
        await SecureStore.deleteItemAsync(key);
    }
    catch(e){throw e}
  },
};
