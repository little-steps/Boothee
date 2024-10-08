import React, { useEffect } from "react";
import { SafeAreaView, View, Platform } from "react-native";
import Root from "./src/navigation";
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
import { store, persistor } from "./src/component/redux/store";
const Wrapper = Platform.OS === "ios" ? SafeAreaView : View;
import { check, request, PERMISSIONS, RESULTS } from "react-native-permissions";

const App = () => {
  const requestLocationPermission = async () => {
    const permission =
      Platform.OS === "ios"
        ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
        : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

    const result = await request(permission);
    switch (result) {
      case RESULTS.GRANTED:
        console.log("The permission is granted");
        break;
      case RESULTS.DENIED:
        console.log("The permission is denied");
        break;
      case RESULTS.BLOCKED:
        console.log("The permission is blocked and not requestable anymore");
        break;
      case RESULTS.UNAVAILABLE:
        console.log("This feature is not available on this device/context");
        break;
    }
  };
  useEffect(() => {
    requestLocationPermission();
  }, []);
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
