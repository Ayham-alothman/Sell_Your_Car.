    import { createSlice } from "@reduxjs/toolkit";


    const SliceSidebarShow=createSlice({
        name:`SidebarShow`,
        initialState:{
            isOpen:false
        },
        reducers:{
            opensidebar:(state)=>{
                state.isOpen=true;
            },
            closesidebar:(state)=>{
                state.isOpen=false;
            }
        }
    });

    export const {opensidebar,closesidebar}=SliceSidebarShow.actions;
    export default SliceSidebarShow.reducer;    