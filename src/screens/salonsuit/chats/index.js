import {
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Text,
  View,
  StatusBar,
  Modal,
  Platform,
} from "react-native";
import React, { useState, useEffect, useContext } from "react";
import Colors, { images, fonts } from "../../../constant";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { useSelector, useDispatch } from "react-redux";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  GetAllThreadsApi,
  SubcriptionDeleteAPI,
  toggleNotification,
  GetUserDetailsApi,
  allreadmesg,
} from "../../../apis";
import Loader from "../../../component/loader";
import moment from "moment";
import { userAction } from "../../../component/redux/userdata";
const Chat = ({ navigation }) => {
  const dispatch = useDispatch();
  const [modalVisible, setmodalVisible] = useState(false);
  const userType = useSelector((state) => state?.user?.cat);
  const enableCheck = useSelector((state) => state?.user?.notisend);
  const userdata = useSelector((state) => state?.user?.userdata);
  const token = useSelector((state) => state?.user?.auth);
  const [loding, setloding] = useState(false);
  const [allthreads, setallthreads] = useState([]);
  const [request, setrequest] = useState([]);
  const [btncheck, setbtncheck] = useState(1);
  const togglenoti = async (sta) => {
    const data = {
      userId: userdata?.userId,
      enableNotification: sta,
    };
    // console.log(data);
    await toggleNotification({ data })
      .then((res) => {
        setmodalVisible(false);
        dispatch(userAction.enablenoti(sta));
        getthreadsame(sta);
      })
      .catch((error) => {
        console.log("_____error in Token API______", error);
        setmodalVisible(false);
      });
  };
  // console.log(":::9d99", userdata?.userId);
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      setTimeout(() => {
        getthread();
      }, 400);
    });
    return unsubscribe;
  }, []);
  const currentDate = moment().utc(); // Get current UTC time
  const expiryDate = moment.utc(userdata?.subscriptions[0]?.expiry);
  const deletsun = (token, id) => {
    SubcriptionDeleteAPI({ token, id })
      .then((res) => {
        setloding(false);
        // console.log("000000000000", res);
        getuser(token);
      })
      .catch((error) => {
        setloding(false);
        getuser(token);
        // console.log("998989 api______", error);
      });
  };
  const getuser = async (token) => {
    GetUserDetailsApi({ token })
      .then((res) => {
        navigation.navigate("subscriptionplan");
        setloding(false);
        dispatch(userAction.userdata(res.data));
      })
      .catch((error) => {
        navigation.navigate("subscriptionplan");
        setloding(false);
        console.log("_____error in Login Api______", error);
      });
  };
  const getthread = () => {
    setallthreads([]);
    setrequest([]);
    const id = userdata?.userId;
    // setloding(true);
    GetAllThreadsApi({ id })
      .then((res) => {
        console.log("/////", JSON.stringify(res));
        const dataall = res?.data?.data;
        const sortedMessages = dataall?.sort(
          (a, b) => new Date(b.lastMessageTime) - new Date(a.lastMessageTime)
        );

        // setMessages(sortedMessages);
        if (enableCheck == true) {
          setallthreads(sortedMessages);
          // setloding(false);
        } else {
          const requestMessages = [];
          const threadMessages = [];
          sortedMessages?.forEach((message) => {
            if (message?.ProFinderLike == true) {
              threadMessages?.push(message);
            } else {
              requestMessages?.push(message);
            }
          });
          // setloding(false);
          setallthreads(threadMessages);
          setrequest(requestMessages);
        }
      })
      .catch((error) => {
        setloding(false);
        seterr(error?.message);
      });
  };
  const getthreadsame = (fil) => {
    setallthreads([]);
    setrequest([]);
    const id = userdata?.userId;
    setloding(true);
    GetAllThreadsApi({ id })
      .then((res) => {
        const dataall = res?.data?.data;
        if (fil == false) {
          setallthreads(dataall);
          setloding(false);
        } else {
          const requestMessages = [];
          const threadMessages = [];
          dataall?.forEach((message) => {
            if (message?.ProFinderLike == true) {
              threadMessages?.push(message);
            } else {
              requestMessages?.push(message);
            }
          });
          setloding(false);
          setallthreads(threadMessages);
          setrequest(requestMessages);
        }
      })
      .catch((error) => {
        setloding(false);
        seterr(error?.message);
      });
  };
  const formatTime = (time) => {
    const now = moment();
    const inputTime = moment(time);

    if (inputTime.isSame(now, "day")) {
      // If it's today
      return `Today: ${inputTime.format("h:mm A")}`;
    } else if (inputTime.isSame(now.subtract(1, "day"), "day")) {
      // If it's yesterday
      return `Yesterday: ${inputTime.format("h:mm A")}`;
    } else {
      // Otherwise, just return the time in '8:20 AM/PM' format
      return inputTime.format("h:mm A");
    }
  };
  const readAllMesg = (itm) => {
    if (itm?.senderId != userdata?.userId && itm?.isRead == false) {
      const id = itm?.senderId;
      allreadmesg({ token, id })
        .then((res) => {
          // console.log("000000000000", res);
        })
        .catch((error) => {
          // console.log("read_____", error);
        });
    }
  };
  const renderItem = ({ item }) => {
    const checkstatus = item?.message
      ?.trim()
      .includes("37f9776c-57fd-4e8c-80e0-interviewstatus");
    const checkinter = item?.message
      ?.trim()
      .includes("3c8c9817-3b26-4af8-ac94-interview");
    const checkimg = item?.message?.trim().includes("https://boothee-s3");
    return (
      <View
        style={{
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "space-between",
          paddingBottom: hp(1),
          marginTop: hp(2),
          borderBottomWidth: 2,
          borderBlockColor: Colors.inputback,
        }}
      >
        <TouchableOpacity
          style={styles.main}
          // onPress={() =>
          //   userType !== "professional"
          //     ? userdata?.subscriptions?.length > 0 &&
          //       !currentDate.isAfter(expiryDate)
          //       ? navigation.navigate("mesg", {
          //           chatID: item?.chatId,
          //           userId:
          //             item?.receiverId == userdata?.userId
          //               ? item?.senderId
          //               : item?.receiverId,
          //           profileimg: item?.profile,
          //           name: item?.fullName,
          //           phon: item?.phoneNumber,
          //         })
          //       : deletsun(token, userdata?.subscriptions[0]?.id)
          //     : navigation.navigate("mesg", {
          //         chatID: item?.chatId,
          //         userId:
          //           item?.receiverId == userdata?.userId
          //             ? item?.senderId
          //             : item?.receiverId,
          //         profileimg: item?.profile,
          //         name: item?.fullName,
          //         phon: item?.phoneNumber,
          //       })
          // }
          onPress={() => {
            const navigateToMesg = (it) => {
              readAllMesg(it);
              navigation.navigate("mesg", {
                chatID: item?.chatId,
                userId:
                  item?.receiverId == userdata?.userId
                    ? item?.senderId
                    : item?.receiverId,
                profileimg: item?.profile,
                name: item?.fullName,
                phon: item?.phoneNumber,
              });
            };

            if (userType !== "professional") {
              if (
                userdata?.subscriptions?.length > 0 &&
                !currentDate.isAfter(expiryDate)
              ) {
                navigateToMesg(item);
              } else {
                deletsun(token, userdata?.subscriptions[0]?.id);
              }
            } else {
              navigateToMesg(item);
            }
          }}
        >
          <Image
            source={item?.profile != "" ? { uri: item?.profile } : images.psp}
            resizeMode="cover"
            style={styles.img}
          />
          <View style={styles.sub}>
            <Text style={styles.txt}>{item?.fullName}</Text>
            <Text style={styles.txt1} numberOfLines={1} ellipsizeMode="tail">
              {!checkimg
                ? checkstatus
                  ? "Interview Status"
                  : checkinter
                  ? "Appointment Send"
                  : item?.message
                : "Image"}
            </Text>
          </View>
        </TouchableOpacity>
        <View style={[styles.time, { alignItems: "flex-end" }]}>
          {item?.isRead == false && item?.senderId != userdata?.userId ? (
            <View
              style={{
                width: wp(2),
                height: wp(2),
                backgroundColor: "red",
                borderRadius: wp(4),
              }}
            />
          ) : null}
          <Text style={styles.timetxt}>
            {formatTime(item?.lastMessageTime)}
          </Text>
        </View>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View style={styles.headview}>
        <View style={{ width: 24 }} />
        <Text style={styles.header}> Conversations</Text>
        <TouchableOpacity onPress={() => setmodalVisible(true)}>
          <Icon name="dots-vertical" size={20} color={Colors.black} />
        </TouchableOpacity>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          width: wp(85),
        }}
      >
        <TouchableOpacity onPress={() => setbtncheck(1)}>
          <Text style={btncheck == 1 ? styles.txt : styles.txt1}>Messages</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setbtncheck(2)}>
          <Text style={btncheck == 2 ? styles.txt : styles.txt1}>Requests</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.flatview}>
        <FlatList
          data={btncheck == 1 ? allthreads : request}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setmodalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={{ flexDirection: "row", alignItems: "center" }}
              onPress={() => togglenoti(true)}
            >
              <Text style={styles.txt3}>Receive messages from anyone</Text>
              {enableCheck ? (
                <Icon name="check" size={20} color={Colors.black} />
              ) : null}
            </TouchableOpacity>
            <TouchableOpacity
              style={{ flexDirection: "row", alignItems: "center" }}
              onPress={() => togglenoti(false)}
            >
              <Text style={styles.txt3}>
                Receive Messages from Liked Profile
              </Text>
              {!enableCheck ? (
                <Icon name="check" size={20} color={Colors.black} />
              ) : null}
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={{ height: hp(80) }}
            onPress={() => setmodalVisible(false)}
          ></TouchableOpacity>
        </View>
      </Modal>
      <Loader status={loding} />
    </View>
  );
};

export default Chat;

const styles = StyleSheet.create({
  headview: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: wp(90),
    marginBottom: hp(4),
    paddingTop: hp(1),
  },
  txt3: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: Colors.black,
    marginBottom: hp(1),
    marginRight: wp(3),
    top: hp(0.5),
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-start",
    alignSelf: "center",
  },
  modalContent: {
    height: hp("10"),
    backgroundColor: Colors.white,
    width: wp(85),
    borderRadius: wp(3),
    alignItems: "flex-start",
    justifyContent: "center",
    paddingLeft: wp(3),
    marginTop: hp(5),
  },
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
  },
  input: {
    fontFamily: fonts.regular,
    color: "black",
    width: wp(52),
  },
  boxloc: {
    width: wp(90),
    backgroundColor: Colors.inputback,
    borderRadius: wp(2),
    flexDirection: "row",
    alignItems: "center",
  },
  btntxt: {
    fontFamily: fonts.regular,
    color: Colors.black,
    width: wp(25),
    textAlign: "center",
    textAlignVertical: "center",
    borderRadius: wp(10),
    fontSize: 13,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.inputback,
    borderRadius: wp(10),
    alignSelf: "center",
    justifyContent: "space-between",
    marginTop: hp(2),
    marginBottom: hp(3),
    paddingVertical: wp(1),
    paddingHorizontal: wp(1),
  },
  flatview: {
    flex: 1,
    marginTop: hp(2),
  },
  sub: {
    flexDirection: "column",
    alignItems: "flex-start",
    width: wp(60),
    marginLeft: wp(2),
  },
  main: {
    flexDirection: "row",
    alignItems: "center",
    width: wp(68),
  },
  txt: {
    fontFamily: fonts.semibold,
    color: Colors.black,
    fontSize: 16,
  },
  txt1: {
    fontFamily: fonts.regular,
    color: Colors.temp,
    fontSize: 12,
  },

  img: {
    width: wp(15),
    height: wp(15),
    borderRadius: wp(8),
  },
  time: {
    flexDirection: "column",
    alignItems: "center",
  },
  timetxt: {
    fontFamily: fonts.regular,
    color: Colors.temp,
    fontSize: 10,
    paddingTop: hp(2),
  },
  timenum: {
    backgroundColor: "red",
    width: wp(5),
    height: wp(5),
    textAlign: "center",
    textAlignVertical: "center",
    borderRadius: wp(2.5),
    color: Colors.white,
    fontSize: 8,
    fontFamily: fonts.semibold,
  },
});
