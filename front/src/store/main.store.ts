import {configureStore } from '@reduxjs/toolkit';
import sidebarShowSlice from './slices/sidebar.show.slice';
import themeSlice from './slices/theme.slice';

export const store=configureStore({reducer:{
    sidebarshow:sidebarShowSlice,
    theme:themeSlice
}});



export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

