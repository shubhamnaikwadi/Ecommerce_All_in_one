import {configureStore} from '@reduxjs/toolkit';
import {setupListeners} from '@reduxjs/toolkit/query';
import type { TypedUseInfiniteQuery } from '@reduxjs/toolkit/query/react';
import { type TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import BreakpointSlice from './BreakpointSlice';
import ToastMessageSlice from './ToastMessageSlice';
import AuthSlice from './AuthSlice';

// import {api} from './api';
// import userReducer from './slices/userSlice';
// import themeReducer from './slices/themeSlice';


export const store = configureStore({
  reducer: {
    // [api.reducerPath]: api.reducer,
    // user: userReducer,
    // theme: themeReducer, 
    breakpoint : BreakpointSlice.reducer,
    toastMessage: ToastMessageSlice.reducer,
    auth: AuthSlice.reducer
    },
    // middleware: (getDefaultMiddleware) =>
    // getDefaultMiddleware({
    //   serializableCheck: false,
    // }) // learn more about this at https://redux-toolkit.js.org/usage/usage-guide#use-with-redux-persist
    // .concat(api.middleware),
});
// setupListeners(store.dispatch); //learn more about this at https://redux-toolkit.js.org/rtk-query/usage/setupListeners

export type RootState = ReturnType<typeof store.getState>;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
// export type AppThunk<ReturnType = void> = ThunkAction<
//   ReturnType,
//   RootState,
//   unknown,
//   Action<string>
// >;   // learn more about this at https://redux-toolkit.js.org/usage/usage-with-typescript#define-rootstate-and-appdispatch-types
// export * from './api'; // uncomment this line if you have api slices
// export * from './slices'; // uncomment this line if you have other slices
// export * from './selectors'; // uncomment this line if you have selectors
// export * from './thunks'; // uncomment this line if you have thunks
// export * from './middleware'; // uncomment this line if you have custom middleware
// export * from './utils'; // uncomment this line if you have utils
// export * from './hooks'; // uncomment this line if you have custom hooks
