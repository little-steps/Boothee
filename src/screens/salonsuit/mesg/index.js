import {
  StyleSheet,
  StatusBar,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  FlatList,
  Modal,
  Linking,
  Platform,
  KeyboardAvoidingView,
  Keyboard,
} from "react-native";
import React, { useState, useRef, useEffect, useContext } from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon1 from "react-native-vector-icons/MaterialCommunityIcons";
import Icon2 from "react-native-vector-icons/Feather";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import DateTimePicker from "react-native-modal-datetime-picker";
import io from "socket.io-client";
import {
  BlockUserApi,
  GetAllChatsApi,
  ChatImageAPI,
  ReportUserApi,
  GetUserProfileDetailsApi,
  SubcriptionDeleteAPI,
  allreadmesg,
} from "../../../apis";
import Loader from "../../../component/loader";
import Toast from "react-native-simple-toast";
import ImagePicker from "react-native-image-crop-picker";
import { Image as compressImage } from "react-native-compressor";
import ImageView from "react-native-image-viewing";
import moment from "moment";
import { useSelector, useDispatch } from "react-redux";
import { LogoutFun } from "../../../component/logout";

const Mesg = ({ navigation, route }) => {
  const logout = LogoutFun();
  const Wrapper = Platform.OS == "android" ? View : KeyboardAvoidingView;
  const userIdChat = route.params.userId;
  const profileimg = route.params.profileimg;
  const phonenumb = route.params.phon;
  console.log(phonenumb, ":");
  const name = route.params.name;
  const dispatch = useDispatch();
  const userData = useSelector((state) => state?.user?.userdata);
  const token = useSelector((state) => state?.user?.auth);
  const [visimg, setvisimg] = useState("");
  const [appoint, setappoint] = useState([]);
  const [des, setdes] = useState("");
  const [randomChatId, setrandomChatId] = useState(
    route?.params?.chatID
      ? route?.params?.chatID
      : Math.floor(100000000 + Math.random() * 900000000)
  );
  const [message, setMessage] = useState("");
  const [receivedMsg, setReceivedMsg] = useState([]);
  const [socket, setSocket] = useState(null);
  const [loding, setloding] = useState(false);
  const [err, seterr] = useState("");
  const [key, setkey] = useState(false);
  const userType = useSelector((state) => state?.user?.cat);
  const [dateset, setdateset] = useState(false);
  const [dat, setdat] = useState("");
  const [timeset, settimeset] = useState(false);
  const [time, settime] = useState("");
  const [txt, settxt] = useState("");
  const [password, setpassword] = useState("");
  const [modalVisible, setmodalVisible] = useState(false);
  const [report, setreport] = useState(false);
  const [repmesg, setrepmesg] = useState("");
  const [visible, setIsVisible] = useState(false);
  const [viewlat, setviewlat] = useState(false);
  console.log(receivedMsg[0]);
  useEffect(() => {
    getchats();
  }, []);
  const readAllMesg = (itm) => {
    if (receivedMsg.length > 0) {
      const dataf = receivedMsg[0];
      if (dataf?.senderId != userData?.userId) {
        const id = dataf?.senderId;
        allreadmesg({ token, id })
          .then((res) => {
            console.log("000000000000", res);
          })
          .catch((error) => {
            console.log("read_____", error);
          });
      }
    }
  };
  const getchats = () => {
    seterr("");
    const id = randomChatId;
    setloding(true);
    GetAllChatsApi({ id })
      .then((res) => {
        console.log("--------", JSON.stringify(res));
        const datamesg = res?.data?.data;
        setReceivedMsg(datamesg.reverse());
        setloding(false);
      })
      .catch((error) => {
        setloding(false);
        seterr(error?.message);
      });
  };
  const GetUserData = (token, userID) => {
    // console.log(token, userID);
    const id = userID;
    GetUserProfileDetailsApi({ token, id })
      .then((res) => {
        const idey = res?.user?.id;
        if (res?.user?.roleId == 2) {
          navigation.navigate("salonprofile", {
            userId: idey,
          });
        } else if (res?.user?.roleId == 3) {
          navigation.navigate("privateprofiledetail", {
            userId: idey,
          });
        } else {
          navigation.navigate("profiledetail", {
            userId: idey,
          });
        }
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        // console.log("UserDatadddd error______", error);
      });
  };
  useEffect(() => {
    // const newSocket = io("wss://www.bootheesalon.com");
    const newSocket = io("wss://www.bootheesalon.com", {
      path: "/socket.io/",
    });
    setSocket(newSocket);

    newSocket.on("connect", () => {
      // console.log("Connected to server");

      const chatId = randomChatId;
      newSocket.emit("joinChat", { chatId });

      // console.log(`User ${newSocket.id} joined chat ${chatId}`);
    });

    newSocket.on("receiveMessage", (obj) => {
      console.log("Received message from server: ", obj);

      setReceivedMsg((prevMessages) => {
        const updatedMessages = [obj, ...prevMessages];
        return updatedMessages;
      });
    });

    newSocket.on("disconnect", () => {
      console.log("Disconnected from server");
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);
  // console.log("222", route?.params?.chatID);
  const sendMessagetoClient = () => {
    if (message && socket) {
      socket.emit("sendMessage", {
        chatId: randomChatId,
        senderId: userData?.userId,
        receiverId: userIdChat,
        message: message,
        isRead: false,
      });

      setMessage("");
    }
  };

  const sendImageToClient = (img) => {
    if (img && socket) {
      socket.emit("sendMessage", {
        chatId: randomChatId,
        senderId: userData?.userId,
        receiverId: userIdChat,
        message: img,
        isRead: false,
      });

      setMessage("");
    }
  };

  const sendInvitation = () => {
    setviewlat(false);
    if (des && socket) {
      const invt = `3c8c9817-3b26-4af8-ac94-interview ${des} 3c8c9817-3b26-4af8-ac94-interview ${dat}${time} `;
      socket.emit("sendMessage", {
        chatId: randomChatId,
        senderId: userData?.userId,
        receiverId: userIdChat,
        message: invt,
        isRead: false,
      });

      setMessage("");
    }
  };

  const acceptInvitation = (id, bol) => {
    if (socket) {
      const invt = `37f9776c-57fd-4e8c-80e0-interviewstatus,${id},${bol}`;
      socket.emit("sendMessage", {
        chatId: randomChatId,
        senderId: userData?.userId,
        receiverId: userIdChat,
        message: invt,
        isRead: false,
      });

      setMessage("");
    }
  };
  const renderItem = ({ item }) => {
    // console.log(item);
    const checkstatus = item?.message
      ?.trim()
      .includes("37f9776c-57fd-4e8c-80e0-interviewstatus");

    let cleanedMessageParts = [];
    let formattedDate = "";
    let formattedTime = "";
    let idss = "";
    let statuses = "";

    const checkImage = item?.message?.includes("https://boothee");

    const ifappointment = item?.message?.includes(
      "3c8c9817-3b26-4af8-ac94-interview"
    );

    if (ifappointment) {
      const messageParts = item?.message?.split(
        "3c8c9817-3b26-4af8-ac94-interview"
      );
      cleanedMessageParts = messageParts
        .map((part) => part.trim())
        .filter((part) => part !== "");
      const parsedDate = moment(cleanedMessageParts[1], "DD-MMM - YYYYhh:mm A");
      // console.log("h", cleanedMessageParts);

      formattedDate = parsedDate.format("YYYY-MM-DD");
      formattedTime = parsedDate.format("hh:mm A");

      receivedMsg.map((dta) => {
        const parts = dta.message.split(",");
        if (
          parts[0] == "37f9776c-57fd-4e8c-80e0-interviewstatus" &&
          parts[1] == item.id
        ) {
          idss = parts[1];
          statuses = parts[2];
        }
      });
    }
    if (checkstatus) {
      return null;
    }
    // console.log("item", item.id, statuses, item?.id == idss);

    return ifappointment ? (
      <View style={styles.customoffer}>
        <Text style={styles.texttitle}>Custom Offer</Text>
        <Text style={styles.customDes}>Description</Text>
        <Text style={styles.customDetail}>
          {cleanedMessageParts && cleanedMessageParts[0]}
        </Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginVertical: hp(1),
            borderBottomWidth: userType === "professional" ? 0.5 : 0,
            borderBottomColor: Colors.placeholder,
            paddingBottom: userType === "professional" ? hp(2) : hp(0),
          }}
        >
          <View style={styles.box}>
            <Icon name="date-range" size={17} color={Colors.main} />
            <Text style={[styles.customDes, { marginLeft: wp(1.5) }]}>
              {formattedDate}
            </Text>
          </View>
          <View style={styles.box}>
            <Icon1 name="clock-time-four" size={17} color={Colors.main} />
            <Text style={[styles.customDes, { marginLeft: wp(1.5) }]}>
              {formattedTime}
            </Text>
          </View>
        </View>
        {userType === "salon" ||
        (userType === "private" && item?.id == idss) ? (
          <View
            style={[
              styles.box,
              {
                backgroundColor:
                  statuses == "true"
                    ? "rgba(82, 182, 154, 0.15)"
                    : "rgba(190, 25, 28, 0.1)",
                elevation: 0,
                width: wp(80),
              },
            ]}
          >
            <Text
              style={[
                styles.customDes,
                {
                  color:
                    statuses == "true"
                      ? "rgba(82, 182, 154, 1)"
                      : "rgba(190, 25, 28, 1)",
                },
              ]}
            >
              {statuses == "true" ? "Accepted" : "Declined"}
            </Text>
          </View>
        ) : null}

        {/* {userType === "salon" ||
        (userType === "private" && statuses === true) ||
        statuses === false ? (
          <TouchableOpacity
            style={[
              styles.box,
              {
                backgroundColor:
                  statuses == "true"
                    ? "rgba(82, 182, 154, 0.15)"
                    : "rgba(190, 25, 28, 0.1)",
                elevation: 0,
                width: wp(80),
              },
            ]}
          >
            <Text
              style={[
                styles.customDes,
                {
                  color:
                    statuses == "true"
                      ? "rgba(82, 182, 154, 1)"
                      : "rgba(190, 25, 28, 1)",
                },
              ]}
            >
              {statuses == "true" ? "Accepted" : "Declined"}
            </Text>
          </TouchableOpacity>
        ) : null} */}
        {userType === "professional" ? (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginVertical: hp(1),
            }}
          >
            {item?.id == idss ? (
              <TouchableOpacity
                style={[
                  styles.box,
                  {
                    backgroundColor:
                      statuses == "true"
                        ? "rgba(82, 182, 154, 0.15)"
                        : "rgba(190, 25, 28, 0.1)",
                    elevation: 0,
                    width: wp(80),
                  },
                ]}
              >
                <Text
                  style={[
                    styles.customDes,
                    {
                      color:
                        statuses == "true"
                          ? "rgba(82, 182, 154, 1)"
                          : "rgba(190, 25, 28, 1)",
                    },
                  ]}
                >
                  {statuses == "true" ? "Accepted" : "Declined"}
                </Text>
              </TouchableOpacity>
            ) : (
              <>
                <TouchableOpacity
                  style={[
                    styles.box,
                    { backgroundColor: "rgba(190, 25, 28, 0.1)", elevation: 0 },
                  ]}
                  onPress={() => acceptInvitation(item.id, false)}
                >
                  <Text
                    style={[
                      styles.customDes,
                      { color: "rgba(190, 25, 28, 1)" },
                    ]}
                  >
                    Decline
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.box,
                    {
                      backgroundColor: "rgba(82, 182, 154, 0.15)",
                      elevation: 0,
                    },
                  ]}
                  onPress={() => acceptInvitation(item.id, true)}
                >
                  <Text
                    style={[
                      styles.customDes,
                      { color: "rgba(82, 182, 154, 1)" },
                    ]}
                  >
                    Accept
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        ) : null}
      </View>
    ) : (
      <View style={styles.flatview}>
        {checkImage ? (
          <TouchableOpacity
            style={{
              marginBottom: hp(1),
              marginLeft:
                userData?.userId !== item?.receiverId ? wp(0) : wp(11),
              alignSelf:
                userData?.userId !== item?.receiverId
                  ? "flex-end"
                  : "flex-start",
            }}
            onPress={() => {
              setvisimg(item?.message), setIsVisible(true);
            }}
          >
            <Image
              source={{ uri: item?.message }}
              resizeMode="cover"
              style={{ width: wp(50), height: wp(60) }}
            />
          </TouchableOpacity>
        ) : null}
        {userData?.userId === item?.receiverId && !checkImage ? (
          <View style={styles.mesgui2}>
            <Text style={styles.mesg}>{item?.message}</Text>
            <Text style={styles.mesg2}>{formatTime(item?.timestamp)}</Text>
          </View>
        ) : userData?.userId !== item?.receiverId && !checkImage ? (
          <View style={styles.mesgui}>
            <Text style={[styles.mesg, { color: Colors.white }]}>
              {item?.message}
            </Text>
            <Text style={styles.mesg2}>{formatTime(item?.timestamp)}</Text>
          </View>
        ) : null}
      </View>
    );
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

  const showDatePicker = () => {
    setdateset(true);
  };

  const hideDatePicker = () => {
    setdateset(false);
  };

  const handleConfirm = (date) => {
    const time = moment(date).format("DD-MMM - YYYY");
    setdat(time);
    hideDatePicker();
  };

  // -------------2nd date--------

  const showtime = () => {
    settimeset(true);
  };

  const hideDatePickersecond = () => {
    settimeset(false);
  };

  const handleConfirmsecond = (date) => {
    const time = moment(date).format("hh:mm A");

    settime(time);
    hideDatePickersecond();
  };
  // console.log(randomChatId, userData?.userId, userIdChat, message);
  const ReportUserApiHit = () => {
    setloding(true);
    const data = {
      userId: userIdChat,
      chatId: randomChatId,
      reason: repmesg,
    };
    ReportUserApi({ data })
      .then((res) => {
        setreport(false);
        setloding(false);

        Toast.show("Report Send Successfully");
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        setloding(false);
        // console.log("_____error in Login Api______", error);
        seterr(error?.message);
      });
  };

  const BlockUserApiHit = () => {
    setloding(true);

    const data = {
      userId: userIdChat,
      chatId: randomChatId,
    };
    BlockUserApi({ data })
      .then((res) => {
        setloding(false);

        Toast.show("User Block Successfully");
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        setloding(false);
        // console.log("_____error in Login Api______", error);
        seterr(error?.message);
      });
  };
  const selectImages = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
    }).then(async (images) => {
      const compressedImageUri = await compressImage.compress(images.path, {
        compressionMethod: "auto",
        quality: 0.5,
        maxWidth: 800,
        maxHeight: 600,
      });
      uploadDocument(compressedImageUri);
    });
  };
  // console.log(userIdChat);
  const uploadDocument = async (pth) => {
    setloding(true);
    const img = {
      uri: pth,
      type: "image/jpeg",
      name: "image.jpg",
    };
    const data = new FormData();
    data.append("file", img);
    await ChatImageAPI({ data })
      .then((res) => {
        sendImageToClient(res?.imageUrl);
        // console.log("///////////", res);
        setloding(false);
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        setloding(false);
        console.log("error", error);
        seterr(error);
      });
  };
  const keyboardShowListener = Keyboard.addListener("keyboardDidShow", () => {
    console.log("Keyboard is open");
    setkey(true);
  });
  const keyboardHideListener = Keyboard.addListener("keyboardDidHide", () => {
    console.log("Keyboard is closed");
    setkey(false);
  });

  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor={Colors.white}
        translucent
        barStyle="dark-content"
      />
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity
            onPress={() => {
              readAllMesg(),
                setTimeout(() => {
                  navigation.goBack();
                }, 200);
            }}
            style={{ padding: 4 }}
          >
            <Icon name="arrow-back-ios" size={20} color="#000" />
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginLeft: wp(5),
            }}
            onPress={() => GetUserData(token, userIdChat)}
          >
            <Image
              source={profileimg != "" ? { uri: profileimg } : images.psp}
              resizeMode="cover"
              style={styles.img}
            />
            <View
              style={{
                flexDirection: "column",
                alignItems: "flex-start",
                marginLeft: wp(2),
              }}
            >
              <Text style={styles.txt}>{name}</Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {phonenumb !== "00" ? (
            <TouchableOpacity
              onPress={() => Linking.openURL(`tel:${phonenumb}`)}
            >
              <Icon2
                name="phone"
                size={20}
                color={Colors.black}
                style={{ marginRight: wp(2) }}
              />
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity onPress={() => setmodalVisible(true)}>
            <Icon1 name="dots-vertical" size={25} color={Colors.black} />
          </TouchableOpacity>
        </View>
      </View>
      <Wrapper style={{ flex: 1 }} behavior="padding">
        <View
          style={{ flex: 1, marginBottom: hp(1), paddingHorizontal: wp(5) }}
        >
          <FlatList
            data={receivedMsg}
            renderItem={renderItem}
            inverted
            // keyExtractor={(item) => item.id.toString()}
            maxToRenderPerBatch={5}
            removeClippedSubviews={true}
          />
        </View>
        <View
          style={{
            height: hp(7),
            backgroundColor: "#FAF8F7",
            width: wp(90),
            alignSelf: "center",
            justifyContent: "space-between",
            flexDirection: "row",
            marginBottom: key ? (Platform.OS == "ios" ? hp(6) : 0) : 0,
          }}
        >
          <View
            style={{
              width: wp(75),
              backgroundColor: "white",
              borderWidth: 0.5,
              borderColor: "#B6B6C2",
              borderRadius: wp(2),
              height: hp(6),
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingHorizontal: wp(2),
            }}
          >
            <TextInput
              style={styles.input}
              onChangeText={(txt) => setMessage(txt)}
              value={message}
              placeholder="Type your message..."
              keyboardType="default"
              autoCapitalize="none"
              placeholderTextColor="#888"
            />
            <TouchableOpacity
              style={{
                flexDirection: "row",
                alignItems: "center",
              }}
              onPress={() => selectImages()}
            >
              <Icon name="attach-file" size={20} color="#B6B6C2" />
            </TouchableOpacity>
          </View>
          <TouchableOpacity onPress={() => sendMessagetoClient()}>
            <Image source={images.go} resizeMode="cover" style={styles.img} />
          </TouchableOpacity>
        </View>
      </Wrapper>
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setmodalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={{ flexDirection: "column", alignItems: "flex-start" }}>
              {userType == "professional" ? null : (
                <TouchableOpacity
                  onPress={() => {
                    setmodalVisible(false),
                      setTimeout(() => {
                        // refRBSheet.current.open();
                        setviewlat(true);
                      }, 500);
                  }}
                >
                  <Text style={styles.modaltxt}>Setup Appointment</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                onPress={() => {
                  setmodalVisible(false),
                    setTimeout(() => {
                      setreport(true);
                    }, 400);
                }}
              >
                <Text style={styles.modaltxt}>Report User</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => BlockUserApiHit()}>
                <Text style={styles.modaltxt}>Block User</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={{ height: hp(80), width: wp(100) }}
            onPress={() => setmodalVisible(false)}
          ></TouchableOpacity>
        </View>
      </Modal>
      {/* <RBSheet
        ref={refRBSheet}
        // useNativeDriver={false}
        draggable={true}
        dragOnContent={true}
        height={hp(58)}
        customStyles={{
          container: {
            backgroundColor: "#FAF8F7",
          },
          wrapper: {
            backgroundColor: "#000000ab",
          },
          draggableIcon: {
            backgroundColor: "#7F7F7F4D",
            width: wp(30),
          },
        }}
        customModalProps={{
          animationType: "slide",
          statusBarTranslucent: true,
        }}
        customAvoidingViewProps={{
          enabled: false,
        }}
      > */}
      {viewlat ? (
        <View style={styles.mainbottom}>
          <Text style={styles.sheettitle}>Appointment Offer</Text>
          <Text style={[styles.labelnet, { marginTop: hp(2) }]}>
            Description
          </Text>
          <View
            style={[
              styles.inputContainer,
              { width: wp(90), height: hp(15), marginTop: hp(1) },
            ]}
          >
            <TextInput
              style={[
                styles.input2,
                {
                  height: hp(15),
                  textAlignVertical: "top",
                  paddingVertical: hp(1),
                },
              ]}
              onChangeText={(txt) => setdes(txt)}
              value={des}
              placeholder="Enter Appointment description(50 words max)"
              placeholderTextColor="#B6B6C2"
              multiline={true}
            />
          </View>
          <Text style={[styles.labelnet, { marginTop: hp(1) }]}>Date</Text>
          <TouchableOpacity
            style={[styles.inputContainer, { width: wp(90), marginTop: hp(1) }]}
            onPress={() => setdateset(true)}
          >
            <TextInput
              style={styles.input2}
              onChangeText={() => console.log("first")}
              value={dat}
              placeholder="26 Jan, 2022"
              placeholderTextColor="#B6B6C2"
              editable={false}
            />
          </TouchableOpacity>
          <Text style={[styles.labelnet, { marginTop: hp(1) }]}>Time</Text>
          <TouchableOpacity
            style={[styles.inputContainer, { width: wp(90), marginTop: hp(1) }]}
            onPress={() => settimeset(true)}
          >
            <TextInput
              style={styles.input2}
              value={time}
              placeholder="06:00 PM"
              placeholderTextColor="#B6B6C2"
              editable={false}
            />
          </TouchableOpacity>

          <Button text="Send Invitation" top="3" mov={() => sendInvitation()} />
        </View>
      ) : null}
      {/* </RBSheet> */}
      <DateTimePicker
        isVisible={dateset}
        // isVisible={true}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
        display={Platform.OS === "ios" ? "inline" : "default"}
      />
      <DateTimePicker
        isVisible={timeset}
        // isVisible={true}
        mode="time"
        onConfirm={handleConfirmsecond}
        onCancel={hideDatePickersecond}
        // display={Platform.OS === "ios" ? "inline" : "default"}
      />
      <Modal
        animationType="fade"
        transparent={true}
        visible={report}
        onRequestClose={() => setreport(false)}
      >
        <View style={styles.reportview}>
          <View style={styles.modalreport}>
            <TextInput
              style={styles.repot}
              onChangeText={(txt) => setrepmesg(txt)}
              value={repmesg}
              placeholder="Type here..."
              keyboardType="url"
              autoCapitalize="none"
              placeholderTextColor="#888"
            />
            <View style={{ alignSelf: "center" }}>
              <Button
                text="Send Report"
                wid="40"
                hig="4"
                top="2"
                ft={14}
                mov={() => ReportUserApiHit()}
              />
            </View>
          </View>

          <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => setreport(false)}
          ></TouchableOpacity>
        </View>
      </Modal>
      <Loader status={loding} />
      {visible ? (
        <ImageView
          images={[
            {
              uri: visimg,
            },
          ]}
          imageIndex={0}
          visible={visible}
          onRequestClose={() => {
            setIsVisible(false), setvisimg("");
          }}
        />
      ) : null}
    </View>
  );
};

export default Mesg;

const styles = StyleSheet.create({
  flatview: {
    marginBottom: hp(1),
  },
  box: {
    width: wp(38),
    height: hp(5),
    backgroundColor: Colors.white,
    elevation: 1,
    borderRadius: wp(2),
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  customoffer: {
    width: wp(90),
    backgroundColor: Colors.white,
    elevation: 1,
    borderRadius: wp(3),
    paddingVertical: hp(0.5),
    paddingHorizontal: wp(4),
    marginVertical: hp(2),
  },
  mesgui2: {
    flexDirection: "row",
    alignItems: "center",
    width: wp(78),
    backgroundColor: "#c8baa573",
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(3),
    justifyContent: "space-between",
    borderBottomLeftRadius: wp(5),
    borderBottomRightRadius: wp(5),
    borderTopRightRadius: wp(5),
  },
  texttitle: {
    fontSize: 16,
    color: "rgba(40, 40, 40, 1)",
    fontFamily: fonts.medium,
    textAlign: "center",
    paddingBottom: hp(1),
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.placeholder,
  },
  customDes: {
    fontSize: 14,
    color: "rgba(40, 40, 40, 1)",
    fontFamily: fonts.medium,
    marginBottom: hp(0.5),
    marginTop: hp(1),
  },
  customDetail: {
    fontSize: 12,
    color: "rgba(40, 40, 40, 0.6)",
    fontFamily: fonts.regular,
    // marginTop: hp(1),
  },
  mesgui: {
    flexDirection: "row",
    alignItems: "center",
    width: wp(78),
    backgroundColor: "#524532",
    paddingVertical: hp(1.5),
    paddingHorizontal: wp(3),
    justifyContent: "space-between",
    borderBottomLeftRadius: wp(5),
    borderTopRightRadius: wp(5),
    borderTopLeftRadius: wp(5),
    // marginBottom: hp(2),
    alignSelf: "flex-end",
  },
  input: {
    width: wp(60),
  },
  repot: {
    width: wp(80),
    height: hp(18),
    textAlignVertical: "top",
    borderWidth: 1.5,
    borderColor: Colors.inputback,
    borderRadius: wp(3),
    paddingHorizontal: wp(2),
  },
  mainbottom: {
    flex: 1,
    backgroundColor: "#FAF8F7",
    paddingHorizontal: wp(5),
    paddingTop: hp(1),
    position: "absolute",
    marginTop: hp(38),
    borderWidth: 2,
    borderColor: Colors.main,
    borderRadius: wp(5),
  },
  labelnet: {
    fontSize: 14,
    color: Colors.black,
    fontFamily: fonts.regular,
  },
  sheettitle: {
    fontSize: 16,
    textAlign: "center",
    color: Colors.black,
    fontFamily: fonts.semibold,
  },
  input2: {
    flex: 1,
    fontSize: 14,
  },
  mesg: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: Colors.black,
    width: wp(53),
  },
  mesg2: {
    fontSize: 8,
    fontFamily: fonts.regular,
    color: Colors.temp,
  },
  root: {
    flex: 1,
    backgroundColor: "#FAF8F7",
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
  },
  inputContainer: {
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    width: wp("75%"),
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: wp(2),
    borderRadius: wp(3),
    height: hp(6),
  },
  header: {
    width: wp(100),
    height: hp(10),
    backgroundColor: Colors.white,
    borderRadius: wp(7),
    paddingHorizontal: wp(5),
    paddingTop: hp(1),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  img: {
    width: wp(11),
    height: wp(11),
    borderRadius: wp(6),
  },
  txt: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: Colors.black,
  },
  txt1: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: Colors.temp,
  },
  modalOverlay: {
    justifyContent: "flex-end",
    alignSelf: "flex-end",
    width: wp(100),
    height: hp(100),
    alignItems: "flex-end",
  },
  modalContent: {
    // height: hp('12'),
    backgroundColor: Colors.white,
    width: wp(35),
    borderRadius: wp(3),
    alignItems: "flex-start",
    justifyContent: "center",
    paddingLeft: wp(3),
    marginTop: hp(6.5),
    elevation: 4,
    paddingTop: hp(1.5),
    right: wp(9.5),
  },
  modaltxt: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: Colors.black,
    marginBottom: hp(1.5),
  },
  reportview: {
    flex: 1,
    alignSelf: "center",
  },
  modalreport: {
    // height: hp("34"),
    backgroundColor: Colors.white,
    width: wp(85),
    borderRadius: wp(3),
    alignItems: "flex-start",
    justifyContent: "flex-start",
    paddingLeft: wp(3),
    marginTop: hp(6.5),
    elevation: 4,
    paddingTop: hp(1.5),
    paddingBottom: hp(1),
  },
});
