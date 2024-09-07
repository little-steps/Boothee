import { configureStore } from "@reduxjs/toolkit";
import storage from "@react-native-async-storage/async-storage";
import { persistReducer, persistStore } from "redux-persist";
import MyUserCart from "../userdata";

// Persist config
const persistConfig = {
  key: "root",
  storage,
};

const persistedReducer = persistReducer(persistConfig, MyUserCart.reducer);
const store = configureStore({
  reducer: {
    user: persistedReducer,
  },
});
const persistor = persistStore(store);
export { store, persistor };
