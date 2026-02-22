import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import urlSlice from "./urlSlice"

const rootReducer = combineReducers({
  auth: authSlice,
  url: urlSlice
});

const store = configureStore({
  reducer: rootReducer,
});

export default store;
