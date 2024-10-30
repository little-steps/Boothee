import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  StatusBar,
  Platform,
  Alert,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { useSelector } from "react-redux";
import React, { useEffect, useState } from "react";
import Loader from "../../../component/loader";
import { NotificationApi } from "../../../apis";
const notifications = [
  {
    id: "1",
    userImage: require("../../../assets/images/man.png"),
    userName: "Alice Johnson",
    action: "commented on your post.",
    time: "5 mins ago",
  },
  {
    id: "2",
    userImage: require("../../../assets/images/man.png"),
    userName: "Bob Smith",
    action: "liked your picture.",
    time: "20 mins ago",
  },
  {
    id: "3",
    userImage: require("../../../assets/images/man.png"),
    userName: "Charlie Brown",
    action: "started following you.",
    time: "1 hour ago",
  },
  // Add more notifications as needed
];

const Notification = () => {
  const userType = useSelector((state) => state?.user?.cat);
  const [loding, setloding] = useState(false);
  const token = useSelector((state) => state?.user?.auth);
  useEffect(() => {
    NotificationData(token);
  }, []);
  const NotificationData = async (token) => {
    setloding(true);
    NotificationApi({ token })
      .then((res) => {
        setloding(false);
        console.log("{}{}{}{}{}", JSON.stringify(res));
      })
      .catch((error) => {
        setloding(false);
        console.log("_____error in Notification______", error);
      });
  };
  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity style={styles.notificationContainer}>
        <Image source={item.userImage} style={styles.userImage} />
        <View style={styles.notificationTextContainer}>
          <Text style={styles.notificationMessage}>
            <Text style={styles.userName}>{item.userName} </Text>
            {item.action}
          </Text>
          <Text style={styles.notificationTime}>{item.time}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <Text style={styles.header}>Notifications</Text>
      <View style={{ flex: 1, width: wp(90) }}>
        <FlatList
          data={notifications}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
        />
      </View>
      <Loader status={loding} />
    </View>
  );
};
export default Notification;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF8F7",
    alignItems: "center",
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),

    paddingHorizontal: wp(5),
  },
  header: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    textAlign: "center",
    color: Colors.black,
    marginBottom: hp(3),
  },
  notificationContainer: {
    flexDirection: "row",
    paddingHorizontal: wp(2),
    paddingVertical: hp(2),
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    alignItems: "center",
    justifyContent: "space-between",
  },
  userImage: {
    width: wp("12%"),
    height: wp("12%"),
    borderRadius: wp("6%"),
  },
  notificationTextContainer: {
    flex: 1,
    marginLeft: wp("2.5%"),
  },
  userName: {
    fontSize: 14,
    color: Colors.black,
    fontFamily: fonts.medium,
  },
  notificationMessage: {
    fontSize: 14,
    color: Colors.temp,
    fontFamily: fonts.regular,
  },
  notificationTime: {
    fontSize: 10,
    color: Colors.black,
    fontFamily: fonts.medium,
    marginTop: hp("0.5%"),
  },
});
