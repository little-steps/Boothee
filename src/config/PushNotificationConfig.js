import PushNotification from "react-native-push-notification";
import { navigate, navigateto, push } from "./NavigationService";

const PushNotificationsConfigs = {
  congigurations: () => {
    PushNotification.configure({
      onNotification: (notification) => {
        console.log("_)_)_)_", JSON.stringify(notification));
        if (notification.data.roleId == 1) {
          setTimeout(() => {
            navigateto("probottomtab", "notification");
          }, 600);
        } else {
          setTimeout(() => {
            navigateto("bottomtab", "notification");
          }, 600);
        }
      },

      onRegistrationError: (err) => {},
      // IOS ONLY (optional): default: all - Permissions to register.
      permissions: {
        alert: true,
        badge: true,
        sound: true,
      },
      popInitialNotification: true,
      requestPermissions: false,
    });
  },
};
export default PushNotificationsConfigs;
