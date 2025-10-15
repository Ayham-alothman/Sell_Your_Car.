import { createSlice } from "@reduxjs/toolkit";
import { Storage } from "../../internal.storage/storage.main";

const themeS=Storage.GetElement(`theme`)||`light`;

const SliceTheme= createSlice({
    name:`SliceTheme`,
    initialState:{theme:themeS},
    reducers:{
      SetThemeDark:(state)=>{
        state.theme=`dark`;
        Storage.AddItemStorage(`theme`,`dark`);
    },
      SetThemeLight:(state)=>{
        state.theme=`light`;
        Storage.AddItemStorage(`theme`,`light`);
    }
    }
})

export const {SetThemeDark,SetThemeLight}=SliceTheme.actions;
export default SliceTheme.reducer;