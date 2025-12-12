import React, { useEffect } from "react";
import { SafeAreaView, View, Platform } from "react-native";
import Root from "./src/navigation";
import { PersistGate } from "redux-persist/integration/react";
import { Provider, useSelector } from "react-redux";
import { store, persistor } from "./src/component/redux/store";
import PushNotification from "react-native-push-notification";
import messaging from "@react-native-firebase/messaging";
const Wrapper = Platform.OS === "ios" ? SafeAreaView : View;
import PushNotificationIOS from "@react-native-community/push-notification-ios";
import {
  request,
  requestNotifications,
  PERMISSIONS,
  RESULTS,
} from "react-native-permissions";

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
    requestNotifications(["alert", "sound"]).then(({ status, settings }) => {});
  }, []);

  useEffect(() => {
    getNotifications();
    Platform.OS == "android" && _createChannel();
    const unsubscribe = messaging().onMessage((remoteMessage) => {
      Platform.OS === "ios" &&
        PushNotificationIOS.addNotificationRequest({
          id: new Date().toString(),
          title: remoteMessage.notification?.title,
          body: remoteMessage.notification?.body,
          category: "userAction",
          userInfo: remoteMessage.data,
        });
    });
    return unsubscribe;
  }, []);
  const getNotifications = async () => {
    // const authorizationStatus = await messaging().requestPermission();

    // if (authorizationStatus) {
    //   console.log("Permission status:", authorizationStatus);
    // }
    await messaging().onNotificationOpenedApp((remoteMessage) => {});
    await messaging()
      .getInitialNotification()
      .then((remoteMessage) => {});
  };

  const _createChannel = () => {
    PushNotification.createChannel(
      {
        channelId: "fcm_fallback_notification_channel",
        channelName: "fcm_fallback_notification_channel",
        channelDescription: "A channel to categorise your notifications",
        soundName: "default",
        importance: 4,
        vibrate: true,
      },
      () => {}
    );
  };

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
