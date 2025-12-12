import React, { useState, useEffect } from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
  PermissionsAndroid,
  Alert,
  Modal,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon2 from "react-native-vector-icons/MaterialCommunityIcons";
import Icon1 from "react-native-vector-icons/Feather";
import Colors, { images, fonts } from "../../../constant";
import Icon3 from "react-native-vector-icons/Ionicons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import {
  GetUserProfileDetailsApi,
  GetAllThreadsApi,
  SubcriptionDeleteAPI,
  GetUserDetailsApi,
} from "../../../apis";
import Loader from "../../../component/loader";
import Toast from "react-native-simple-toast";
import RNFS from "react-native-fs";
import ImageView from "react-native-image-viewing";
import Pdf from "react-native-pdf";
import moment from "moment";
import { useSelector, useDispatch } from "react-redux";
import { userAction } from "../../../component/redux/userdata";
import { LogoutFun } from "../../../component/logout";

const Profiledetail = ({ navigation, route }) => {
  const logout = LogoutFun();
  const dispatch = useDispatch();
  const [urlArray, setUrlArray] = useState([]);
  const [visible, setIsVisible] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [visimg, setvisimg] = useState([]);
  const userType = useSelector((state) => state?.user?.cat);
  const token = useSelector((state) => state?.user?.auth);
  const userID = route.params?.userId;
  const allcat = useSelector((state) => state?.user?.categories);
  const [sub, setsub] = useState([]);
  const userdata = useSelector((state) => state?.user?.userdata);
  console.log(token);
  const [setchat, setsetchat] = useState("");
  const profileData = {
    image: require("../../../assets/images/man.png"),
    name: "John Doe",
    category: "Hair Specialist",
    location: "San Francisco",
    about:
      "John Doe has over 10 years of experience in hair styling and has worked with numerous celebrities. He specializes in modern techniques and ensures the best care for his clients.",
  };
  const [loding, setloding] = useState(false);
  const [additional, setadditional] = useState({});
  const [userinfo, setuserinfo] = useState({});
  const [weekdays, setweekdays] = useState("");
  useEffect(() => {
    GetUserData(token, userID);
  }, []);
  const GetUserData = (token, userID) => {
    console.log(token, userID);
    setloding(true);
    const id = userID;
    GetUserProfileDetailsApi({ token, id })
      .then((res) => {
        // console.log(res);
        setloding(false);
        setadditional(res?.additionalData[0]);
        setuserinfo(res?.user);
        getcat(res?.user?.UserInformation?.categoriesId);
        setweekdays(res?.additionalData[0].workingDays);
        const portfoiliimgs = res?.user?.UserInformation?.portfolio;
        const urls = portfoiliimgs.split(",");
        setUrlArray(urls);
        setsetchat(res?.chatId);
        const images = portfoiliimgs.split(",").map((url) => ({
          uri: url.trim(),
        }));

        setvisimg(images);
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        setloding(false);
        // console.log("UserData error______", error);
      });
  };
  // console.log(userdata);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      getthread();
    });
    return unsubscribe;
  }, []);

  const [isModalVisible, setModalVisible] = useState(false);

  const openPdf = () => {
    if (userinfo?.UserInformation?.cvUrl !== "") {
      setModalVisible(true);
    } else {
      Toast.show("This User have no CV");
    }
  };
  const closePdf = () => setModalVisible(false);

  const getthread = () => {
    const id = userdata?.userId;
    GetAllThreadsApi({ id })
      .then((res) => {
        // setallthreads(res?.data?.data);
        const dat = res?.data?.data;
        const findMatchingChat = (data, id) => {
          return data.find(
            (item) => item.receiverId === id || item.senderId === id
          );
        };
        const result = findMatchingChat(dat, userID);
        if (result) {
          setsetchat(result?.chatId);
        }
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        seterr(error?.message);
      });
  };

  const getcat = (getcat) => {
    const matchedCategories = allcat
      .map((category) => {
        const matchedSubcategories = category.subcategories.filter(
          (subcategory) => getcat.includes(subcategory.id)
        );

        if (matchedSubcategories.length > 0) {
          return {
            category: category.name,
            subcategories: matchedSubcategories,
          };
        }
        return null;
      })
      .filter(Boolean);
    setsub(matchedCategories);
  };
  const [expandedCategory, setExpandedCategory] = useState(null);
  const toggleExpand = (category) => {
    if (expandedCategory === category) {
      setExpandedCategory(null);
    } else {
      setExpandedCategory(category);
    }
  };

  // const downloadPDF = async (url) => {
  //   setloding(true);
  //   try {
  //     // Check for write permission on Android
  //     if (Platform.OS === "android") {
  //       const granted = await PermissionsAndroid.request(
  //         PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
  //       );

  //       if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
  //         setloding(false);
  //         Alert.alert(
  //           "Permission Denied",
  //           "Storage permission is required to download the file"
  //         );
  //         return;
  //       }
  //     }

  //     // Define file path
  //     const downloadPath = `${RNFS.DownloadDirectoryPath}/cv_of_bothee_user.pdf`;

  //     // Download file
  //     const downloadResult = await RNFS.downloadFile({
  //       fromUrl: url,
  //       toFile: downloadPath,
  //     }).promise;

  //     console.log(downloadResult);

  //     if (downloadResult.statusCode === 200) {
  //       Toast.show("CV Download Successful");
  //       setloding(false);
  //     } else {
  //       Toast.show("Download Failed");
  //       setloding(false);
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     Toast.show("An error occurred while downloading the file");
  //     setloding(false);
  //   }
  // };

  const downloadPDF = async (url) => {
    setloding(true);
    try {
      let downloadPath;

      if (Platform.OS === "android") {
        // Request write permission on Android
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
        );

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          setloding(false);
          Alert.alert(
            "Permission Denied",
            "Storage permission is required to download the file"
          );
          return;
        }

        downloadPath = `${RNFS.DownloadDirectoryPath}/cv_of_bothee_user.pdf`;
      } else if (Platform.OS === "ios") {
        // Use Document Directory Path for iOS
        downloadPath = `${RNFS.DocumentDirectoryPath}/cv_of_bothee_user.pdf`;
      }

      // Download the file
      const downloadResult = await RNFS.downloadFile({
        fromUrl: url,
        toFile: downloadPath,
      }).promise;

      console.log(downloadResult);

      if (downloadResult.statusCode === 200) {
        Toast.show("CV Download Successful");

        if (Platform.OS === "ios") {
          // Optional: Preview the downloaded file on iOS
          RNFS.stat(downloadPath).then(() => {
            console.log(downloadPath);

            // Alert.alert(
            //   "Download Complete",
            //   "File saved to Documents directory.",
            //   [
            //     {
            //       text: "Open",
            //       onPress: () =>
            //         Share.open({
            //           url: `file://${downloadPath}`,
            //         }),
            //     },
            //     { text: "OK" },
            //   ]
            // );
          });
        }
      } else {
        Toast.show("Download Failed");
      }
      setloding(false);
    } catch (error) {
      console.error(error);
      Toast.show("An error occurred while downloading the file");
      setloding(false);
    }
  };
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
        if (error?.message == "Invalid or expired token") {
          logout();
        }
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
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        navigation.navigate("subscriptionplan");
        setloding(false);
        console.log("_____error in Login Api______", error);
      });
  };
  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back-ios" size={20} color={Colors.black} />
        </TouchableOpacity>
      </View>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={
            userinfo?.UserInformation?.profile != ""
              ? { uri: userinfo?.UserInformation?.profile }
              : images.psp
          }
          style={styles.profileImage}
        />
        <Text style={styles.name}>{userinfo?.fullName}</Text>
        <Text style={styles.category}>{sub[0]?.category}</Text>
        <View style={styles.locationContainer}>
          <Icon name="location-pin" size={15} color={Colors.main} />
          <Text style={styles.location}>{userinfo?.UserInformation?.city}</Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-around",
            width: wp(80),
          }}
        >
          <TouchableOpacity
            style={styles.messageButton}
            onPress={() =>
              // userdata?.subscriptions?.length > 0 &&
              // !currentDate.isAfter(expiryDate)
              //   ? setchat == ""
              //     ? navigation.navigate("mesg", {
              //         userId: userinfo?.id,
              //         profileimg: userinfo?.UserInformation?.profile,
              //         name: userinfo?.fullName,
              //       })
              //     : navigation.navigate("mesg", {
              //         userId: userinfo?.id,
              //         profileimg: userinfo?.UserInformation?.profile,
              //         name: userinfo?.fullName,
              //         chatID: setchat,
              //       })
              //   : deletsun(token, userdata?.subscriptions[0]?.id)

              setchat == ""
                ? navigation.navigate("mesg", {
                    userId: userinfo?.id,
                    profileimg: userinfo?.UserInformation?.profile,
                    name: userinfo?.fullName,
                  })
                : navigation.navigate("mesg", {
                    userId: userinfo?.id,
                    profileimg: userinfo?.UserInformation?.profile,
                    name: userinfo?.fullName,
                    chatID: setchat,
                  })
            }
          >
            <Text style={styles.messageText}>Message</Text>
            <Icon1 name="send" size={15} color={Colors.white} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.messageButton}
            onPress={() =>
              Platform.OS == "ios"
                ? openPdf()
                : userinfo?.UserInformation?.cvUrl == ""
                ? Toast.show("This user have no cv")
                : downloadPDF(userinfo?.UserInformation?.cvUrl)
            }
          >
            <Text style={styles.messageText}>
              {Platform.OS == "ios" ? "View CV" : "Download CV"}
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.aboutTitle}>About</Text>
        <Text style={styles.aboutText}>{userinfo?.UserInformation?.about}</Text>
        <Text style={styles.salaryTitle}>Profession & Specialties</Text>
        <View>
          {sub.length !== 0
            ? sub.map((obj) => {
                return (
                  <View key={obj.category}>
                    {/* Main Category */}
                    <TouchableOpacity
                      onPress={() => toggleExpand(obj.category)} // Toggle on icon press
                      style={[
                        styles.ctt,
                        {
                          borderBottomWidth:
                            expandedCategory === obj.category ? 0 : 1,
                          borderBottomLeftRadius:
                            expandedCategory === obj.category ? 0 : wp(2),
                          borderBottomRightRadius:
                            expandedCategory === obj.category ? 0 : wp(2),
                        },
                      ]}
                    >
                      <Text
                        style={{
                          fontSize: 14,
                          fontFamily: fonts.regular,
                          color: Colors.black,
                        }}
                      >
                        {obj?.category}
                      </Text>
                      <Icon
                        name={
                          expandedCategory === obj.category
                            ? "keyboard-arrow-up"
                            : "keyboard-arrow-down"
                        }
                        size={24}
                        color="black"
                      />
                    </TouchableOpacity>
                    {expandedCategory === obj.category ? (
                      <View style={styles.ki}>
                        {expandedCategory === obj.category &&
                          obj.subcategories.map((sub) => (
                            <View key={sub.id} style={styles.subCategory}>
                              <Icon
                                name="check"
                                size={20}
                                color={Colors.main}
                              />
                              <Text
                                style={{
                                  fontSize: 12,
                                  fontFamily: fonts.regular,
                                  color: Colors.black,
                                  marginLeft: wp(1),
                                }}
                              >
                                {sub.name}
                              </Text>
                            </View>
                          ))}
                      </View>
                    ) : null}
                  </View>
                );
              })
            : null}
        </View>

        <Text style={styles.salaryTitle}>Desired Pay Rates</Text>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Booth rent: </Text>
            <Text
              style={[
                styles.boldText,
                { fontFamily: fonts.regular, color: Colors.temp },
              ]}
            >
              Not more than{" "}
            </Text>
            <Text style={styles.highlightText}>
              ${additional?.boothRent} / Month
            </Text>
          </Text>
        </View>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Commission: </Text>
            <Text
              style={[
                styles.boldText,
                { fontFamily: fonts.regular, color: Colors.temp },
              ]}
            >
              Not Less than{" "}
            </Text>
            <Text style={styles.highlightText}>{additional?.commission} %</Text>
          </Text>
        </View>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Salary: </Text>
            <Text
              style={[
                styles.boldText,
                { fontFamily: fonts.regular, color: Colors.temp },
              ]}
            >
              Not Less than{" "}
            </Text>
            <Text style={styles.highlightText}>
              ${additional?.salary} / Month
            </Text>
          </Text>
        </View>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Hourly: </Text>
            <Text
              style={[
                styles.boldText,
                { fontFamily: fonts.regular, color: Colors.temp },
              ]}
            >
              Not Less than{" "}
            </Text>
            <Text style={styles.highlightText}>
              ${additional?.hourly} / Hour
            </Text>
          </Text>
        </View>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Lease Fee: </Text>
            <Text
              style={[
                styles.boldText,
                { fontFamily: fonts.regular, color: Colors.temp },
              ]}
            >
              Not more than{" "}
            </Text>
            <Text style={styles.highlightText}>
              ${additional?.leaseFee} / Month
            </Text>
          </Text>
        </View>

        <Text style={styles.salaryTitle}>Work Availability</Text>
        <View style={styles.salaryInputContainer}>
          {/* <View style={styles.week}>
            <TouchableOpacity style={styles.weekbox}>
              <Text style={styles.weektxt}>Mo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.weekbox}>
              <Text style={styles.weektxt}>Tu</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.weekbox, { backgroundColor: Colors.main }]}
            >
              <Text style={[styles.weektxt, { color: Colors.white }]}>We</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.weekbox}>
              <Text style={styles.weektxt}>Th</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.weekbox}>
              <Text style={styles.weektxt}>Fr</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.weekbox, { backgroundColor: Colors.main }]}
            >
              <Text style={[styles.weektxt, { color: Colors.white }]}>Sa</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.weekbox, { backgroundColor: Colors.main }]}
            >
              <Text style={[styles.weektxt, { color: Colors.white }]}>Su</Text>
            </TouchableOpacity>
          </View> */}
          <View style={styles.week}>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdays?.includes("Monday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdays?.includes("Monday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                Mo
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdays?.includes("Tuesday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdays?.includes("Tuesday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                Tu
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdays?.includes("Wednesday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdays?.includes("Wednesday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                We
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdays?.includes("Thursday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdays?.includes("Thursday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                Th
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdays?.includes("Friday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdays?.includes("Friday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                Fr
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdays?.includes("Saturday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdays?.includes("Saturday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                Sa
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdays?.includes("Sunday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdays?.includes("Sunday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                Su
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.label}>Work Hours</Text>
          <View style={styles.week}>
            <View style={styles.timebox}>
              <Icon3 name="time-outline" size={20} color="black" />

              <TextInput
                style={styles.timeinupt}
                onChangeText={() => console.log("first")}
                value={additional?.startTime}
                placeholder="Start Time"
                placeholderTextColor="#888"
                editable={false}
              />
            </View>
            <Text style={styles.labeltxt}>To</Text>
            <View style={styles.timebox}>
              <Icon3 name="time-outline" size={20} color="black" />

              <TextInput
                style={styles.timeinupt}
                onChangeText={() => console.log("first")}
                value={additional?.endTime}
                placeholder="End Time"
                placeholderTextColor="#888"
                editable={false}
              />
            </View>
          </View>
        </View>

        <View style={styles.header}>
          <Text style={styles.top}>Portfolio</Text>
        </View>

        {urlArray?.length > 0 &&
        urlArray.filter((item) => item.trim() !== "").length !== 0 ? (
          <>
            <TouchableOpacity
              style={[
                styles.header,
                { marginTop: hp(0), marginBottom: hp(5), flexWrap: "wrap" },
              ]}
              activeOpacity={0.8}
            >
              {urlArray.map((obj, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      setSelectedIndex(index); // store pressed index
                      setIsVisible(true); // open viewer
                    }}
                  >
                    <Image
                      source={{ uri: obj }}
                      style={styles.tt}
                      resizeMode="cover"
                    />
                  </TouchableOpacity>
                );
              })}
            </TouchableOpacity>

            <ImageView
              images={visimg}
              imageIndex={selectedIndex} // 👈 use the tapped index
              visible={visible}
              onRequestClose={() => setIsVisible(false)}
            />
          </>
        ) : null}
      </ScrollView>
      <Loader status={loding} />
      <Modal visible={isModalVisible} animationType="slide">
        <View style={styles.modalContainer}>
          <Pdf
            source={{ uri: userinfo?.UserInformation?.cvUrl, cache: true }}
            style={styles.pdf}
            onLoadComplete={(numberOfPages) => {
              console.log(numberOfPages);
            }}
            onError={(error) => {
              error;
            }}
            onPressLink={(uri) => {
              console.log(`Link pressed: ${uri}`);
            }}
          />
          <TouchableOpacity style={styles.close} onPress={() => closePdf()}>
            <Icon name="close" size={18} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};
export default Profiledetail;
const styles = StyleSheet.create({
  close: {
    width: wp(6),
    height: wp(6),
    position: "absolute",
    borderRadius: wp(3),
    backgroundColor: "red",
    right: wp(-2),
    alignItems: "center",
    justifyContent: "center",
    top: hp(-1),
  },
  modalContainer: {
    alignSelf: "center",
    backgroundColor: "white",
    width: wp(90),
    height: hp(80),
    borderWidth: 2,
    borderColor: Colors.placeholder,
    marginTop: hp(10),
    borderRadius: wp(2),
  },
  pdf: {
    width: wp(89),
    height: hp(78),
  },
  tt: {
    width: wp(26),
    height: hp(15),
    marginBottom: hp(1),
    marginRight: wp(2),
    borderRadius: wp(2),
  },
  ctt: {
    width: wp(90),
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    alignSelf: "center",
    backgroundColor: "#fff",
    minWidth: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: wp(2),
    paddingHorizontal: wp(3),
    // height: hp(6),
    paddingVertical: hp(1.3),
    marginTop: hp(1),
  },
  subCategory: {
    // Your subcategory styles here
    paddingLeft: 20,
    paddingBottom: 5,
    flexDirection: "row",
    alignItems: "center",
  },
  ki: {
    backgroundColor: "#fff",
    borderLeftWidth: 1,
    borderLeftColor: "#ccc",
    borderRightWidth: 1,
    borderRightColor: "#ccc",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    borderBottomLeftRadius: wp(2),
    borderBottomRightRadius: wp(2),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    // justifyContent: "space-between",
    width: wp(90),
    marginBottom: hp(1),
  },
  top: {
    fontSize: 16,
    color: Colors.black,
    fontFamily: fonts.semibold,
  },
  see: {
    fontSize: 12,
    color: Colors.main,
    fontFamily: fonts.regular,
  },
  root: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
  },
  timeinupt: {
    width: wp(31),
    height: hp(5),
    color: "#B6B6C2",
    fontSize: 12,
  },
  textTitle: {
    color: "#282828",
    fontFamily: "Inter_500Medium",
    fontSize: 16,
  },
  label: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: Colors.black,
    marginBottom: hp(1),
  },
  week: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // marginVertical: hp(2),
    marginBottom: hp(2),
    width: wp(90),
  },
  timebox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: "#B6B6C24D",
    justifyContent: "center",
    width: wp(40),
    height: hp(5),
    backgroundColor: Colors.white,
  },
  weekbox: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(3),
    borderWidth: 1,
    borderColor: "#B6B6C24D",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
  },
  weektxt: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: "#B6B6C2",
  },
  textRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  textAction: {
    color: "#AF9C80",
    fontFamily: "Inter_500Medium", // Font family
    fontSize: 12, // Font size
  },

  container: {
    flex: 1,
    backgroundColor: "#FAF8F7",
  },
  sendIcon: {
    color: "white",
    transform: [{ rotate: "315deg" }],
  },
  contentContainer: {
    alignItems: "center",
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  name: {
    fontSize: 18,
    fontFamily: fonts.medium,
    marginTop: hp(1),
    color: Colors.black,
    textAlign: "center",
  },
  category: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: Colors.black,
    marginTop: hp(0.5),
    textAlign: "center",
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },
  location: {
    fontSize: 14,
    marginLeft: wp(1),
    fontFamily: fonts.regular,
    color: Colors.black,
  },
  messageButton: {
    flexDirection: "row",
    backgroundColor: "#AF9C80",
    padding: 10,
    borderRadius: wp(2),
    width: wp(36),
    alignItems: "center",
    justifyContent: "center",
    marginTop: hp(3),
  },
  messageText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: Colors.white,
    marginRight: wp(2),
  },
  aboutTitle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: Colors.black,
    marginTop: hp(3),
    textAlign: "left",
    alignSelf: "flex-start",
  },
  aboutText: {
    textAlign: "left",
    marginTop: hp(1),
    fontSize: 14,
    color: Colors.temp,
    alignSelf: "flex-start",
    fontFamily: fonts.regular,
  },
  salaryTitle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: Colors.black,
    marginTop: hp(3),
    textAlign: "left",
    alignSelf: "flex-start",
  },
  salaryInputContainer: {
    alignSelf: "flex-start",
    width: "100%",
    position: "relative",
    marginTop: 10,
  },
  salaryInput: {
    fontSize: 14,
    padding: 10,
    backgroundColor: "#fff",
    minWidth: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    color: "transparent",
  },
  salaryInputOverlayText: {
    position: "absolute",
    left: 12,
    top: 12,
    fontSize: 14,
    color: "#333",
  },
  boldText: {
    color: "#AF9C80",
    fontSize: 14,
    fontFamily: fonts.semibold,
  },
  highlightText: {
    color: "#AF9C80",
    fontSize: 14,
    fontFamily: fonts.semibold,
  },
});
