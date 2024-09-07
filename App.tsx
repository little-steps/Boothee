import React from "react";
import { SafeAreaView, View, Platform } from "react-native";
import Root from "./src/navigation";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import { store, persistor } from "./src/component/redux/store";
const Wrapper = Platform.OS === "ios" ? SafeAreaView : View;

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Wrapper style={{ flex: 1, backgroundColor: "#FAF8F7" }}>
          <Root />
        </Wrapper>
      </PersistGate>
    </Provider>
  );
};

export default App;
