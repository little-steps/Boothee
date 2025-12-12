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
import moment from "moment";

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

const Notification = ({ navigation }) => {
  const userType = useSelector((state) => state?.user?.cat);
  const [loding, setloding] = useState(false);
  const token = useSelector((state) => state?.user?.auth);
  const [err, seterr] = useState("");
  const [notidata, setnotidata] = useState([]);
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      setTimeout(() => {
        NotificationData(token);
      }, 300);
    });
    return unsubscribe;
  }, []);
  const NotificationData = async (token) => {
    setloding(true);
    NotificationApi({ token })
      .then((res) => {
        setloding(false);
        console.log("{}{}{}{}-d{}", JSON.stringify(res));
        setnotidata(res?.data?.notifications);
      })
      .catch((error) => {
        console.log(error);
        setloding(false);
        if (error?.status == 404) {
          seterr(error?.data?.message);
        }
      });
  };
  const renderItem = ({ item }) => {
    const formattedDate = moment(item?.createdAt).format("MM-DD-YYYY");
    const formattedtime = moment(item?.createdAt).format("h:mm a");
    return (
      <TouchableOpacity
        style={styles.notificationContainer}
        onPress={() => handleNoti(item)}
      >
        <Image
          source={
            item?.relatedUserProfile
              ? { uri: item?.relatedUserProfile }
              : images.lo
          }
          style={styles.userImage}
        />
        <View style={styles.notificationTextContainer}>
          <Text style={styles.notificationMessage}>{item.message}</Text>
          <Text style={styles.notificationTime}>
            {formattedDate} at {formattedtime}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };
  const handleNoti = (obj) => {
    if (obj.relatedUserRoleId == null || obj.relatedUserId == null) {
      return;
    }
    if (obj.relatedUserRoleId == 2) {
      // salon
      navigation.navigate("salonprofile", { userId: obj?.relatedUserId });
    } else if (obj.relatedUserRoleId == 3) {
      // private
      navigation.navigate("privateprofiledetail", {
        userId: obj?.relatedUserId,
      });
    } else {
      navigation.navigate("profiledetail", { userId: obj?.relatedUserId });
    }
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
        {notidata?.length > 0 ? (
          <FlatList
            data={notidata}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
          />
        ) : (
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              // marginTop: hp(10),
            }}
          >
            <Text>No Notification Yet</Text>
          </View>
        )}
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
    alignItems: "flex-start",
    justifyContent: "space-between",
    width: wp(90),
  },
  userImage: {
    width: wp("12%"),
    height: wp("12%"),
    borderRadius: wp("6%"),
    borderWidth: 0.4,
    borderColor: Colors.main,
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
    color: Colors.black,
    fontFamily: fonts.regular,
  },
  notificationTime: {
    fontSize: 10,
    color: Colors.temp,
    fontFamily: fonts.medium,
    marginTop: hp("1%"),
  },
});
