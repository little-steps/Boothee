import React, { useEffect, useState } from "react";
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
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon2 from "react-native-vector-icons/Ionicons";
import Icon1 from "react-native-vector-icons/Feather";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import { useSelector } from "react-redux";
import { GetUserProfileDetailsApi, GetAllThreadsApi } from "../../../apis";
import Loader from "../../../component/loader";
import ImageView from "react-native-image-viewing";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
const Salonprofile = ({ navigation, route }) => {
  const [urlArray, setUrlArray] = useState([]);
  const [visible, setIsVisible] = useState(false);
  const [visimg, setvisimg] = useState([]);
  const userType = useSelector((state) => state?.user?.cat);
  const token = useSelector((state) => state?.user?.auth);
  const userID = route.params?.userId;
  const allcat = useSelector((state) => state?.user?.categories);
  const userdata = useSelector((state) => state?.user?.userdata);

  const [sub, setsub] = useState([]);
  const [pos, setpos] = useState([]);
  const [setchatid, setsetchatid] = useState("");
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
  // console.log("8888888383838", userdata?.userId, "------", userID);
  useEffect(() => {
    GetUserData(token, userID);
  }, []);
  const GetUserData = (token, userID) => {
    setloding(true);
    const id = userID;
    GetUserProfileDetailsApi({ token, id })
      .then((res) => {
        console.log("......", JSON.stringify(res?.chatId));
        setloding(false);
        setadditional(res?.additionalData[0]);
        setuserinfo(res?.user);
        setsetchatid(res?.chatId);
        getcat(res?.user?.UserInformation?.categoriesId);
        getpos(res?.user?.UserInformation?.positionsOpen);
        getlocationresult(res?.user?.UserInformation?.locCoordinates);
        setweekdays(res?.additionalData[0].workingDays);
        const portfoiliimgs = res?.user?.UserInformation?.portfolio;
        const urls = portfoiliimgs.split(",");
        setUrlArray(urls);

        const images = portfoiliimgs.split(",").map((url) => ({
          uri: url.trim(),
        }));

        setvisimg(images);

        // getthread(id);
      })
      .catch((error) => {
        setloding(false);
        console.log("UserData error______", error);
      });
  };

  // const getthread = (ids) => {
  //   const id = ids;
  //   console.log(id);
  //   GetAllThreadsApi({ id })
  //     .then((res) => {
  //       const dataall = res?.data?.data;
  //       console.log("----", JSON.stringify(dataall));
  //       setsetchatid(dataall[0]);
  //     })
  //     .catch((error) => {
  //       setloding(false);
  //       seterr(error?.message);
  //     });
  // };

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

  // ----positon----
  const getpos = (getcat) => {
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
    setpos(matchedCategories);
  };
  const [expandedPosCategory, setExpandedPosCategory] = useState(null);
  const togglePosExpand = (category) => {
    console.log(category);
    if (expandedPosCategory === category) {
      setExpandedPosCategory(null);
    } else {
      setExpandedPosCategory(category);
    }
  };
  const [locationData, setlocationData] = useState([]);

  const getlocationresult = (dt) => {
    const [latString, longString] = dt.split(",");
    const lat = parseFloat(latString);
    const long = parseFloat(longString);

    setlocationData([
      {
        lat: lat,
        long: long,
      },
    ]);
  };
  // console.log("*********", setchatid);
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
        <View style={styles.locationContainer}>
          <Icon name="location-pin" size={15} color={Colors.main} />
          <Text style={styles.location}>{userinfo?.UserInformation?.city}</Text>
        </View>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            width: wp(90),
            marginTop: hp(3),
          }}
        >
          <TouchableOpacity
            onPress={() =>
              navigation.navigate("mesg", {
                chatID: setchatid,
                userId: userID,
                profileimg: userinfo?.UserInformation?.profile,
                name: userinfo?.fullName,
                phon: userinfo?.UserInformation?.phoneNumber,
              })
            }
          >
            <Image
              source={images.message}
              style={styles.message}
              resizeMode="cover"
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={{ flexDirection: "row", alignItems: "center" }}
            onPress={() =>
              navigation.navigate("maplocation", {
                cords: locationData,
                nm: userinfo?.fullName,
                id: userID,
                role: userinfo?.roleId,
              })
            }
          >
            <Image
              source={images.global}
              resizeMode="cover"
              style={{ width: wp(4), height: wp(4), marginRight: wp(1) }}
            />

            <Text
              style={{
                color: Colors.main,
                fontSize: 14,
                fontFamily: fonts.medium,
              }}
            >
              See on Map
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.aboutTitle}>About</Text>
        <Text style={styles.aboutText}>{userinfo?.UserInformation?.about}</Text>
        <Text style={styles.salaryTitle}>Positions Available</Text>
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

        <Text style={styles.salaryTitle}>All services we offer</Text>
        <View>
          {pos.length !== 0
            ? pos.map((obj) => {
                return (
                  <View key={obj.category}>
                    {/* Main Category */}
                    <TouchableOpacity
                      onPress={() => togglePosExpand(obj.category)} // Toggle on icon press
                      style={[
                        styles.ctt,
                        {
                          borderBottomWidth:
                            expandedPosCategory === obj.category ? 0 : 1,
                          borderBottomLeftRadius:
                            expandedPosCategory === obj.category ? 0 : wp(2),
                          borderBottomRightRadius:
                            expandedPosCategory === obj.category ? 0 : wp(2),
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
                          expandedPosCategory === obj.category
                            ? "keyboard-arrow-up"
                            : "keyboard-arrow-down"
                        }
                        size={24}
                        color="black"
                      />
                    </TouchableOpacity>
                    {expandedPosCategory === obj.category ? (
                      <View style={styles.ki}>
                        {expandedPosCategory === obj.category &&
                          obj.subcategories.map((sub) => (
                            <View key={pos.id} style={styles.subCategory}>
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
        <Text style={styles.salaryTitle}>Packages</Text>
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
              ${additional?.boothRent} / week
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
            <Text style={styles.highlightText}>{additional?.commission}%</Text>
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
            <Text style={styles.highlightText}>${additional?.salary}/year</Text>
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
            <Text style={styles.highlightText}>${additional?.hourly}/hour</Text>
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
              ${additional?.leaseFee}/Month
            </Text>
          </Text>
        </View>

        <Text style={styles.salaryTitle}>Operational Days</Text>
        <View style={styles.salaryInputContainer}>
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
              <Icon2 name="time-outline" size={20} color="black" />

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
              <Icon2 name="time-outline" size={20} color="black" />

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
          <Text style={styles.top}>Salon Pictures</Text>
          {/* <Text
            style={styles.see}
            onPress={() => navigation.navigate("seeallpic")}
          >
            See All
          </Text> */}
        </View>

        <View
          style={[
            styles.header,
            {
              marginTop: hp(0),
              marginBottom: hp(5),
              justifyContent: "flex-start",
              flexWrap: "wrap",
            },
          ]}
        >
          {urlArray.length > 0 ? (
            <>
              <TouchableOpacity
                style={[
                  styles.header,
                  {
                    marginTop: hp(0),
                    marginBottom: hp(5),
                    flexWrap: "wrap",
                    justifyContent: "flex-start",
                  },
                ]}
                onPress={() => setIsVisible(true)}
              >
                {urlArray.length > 0
                  ? urlArray.map((obj, index) => {
                      return (
                        <Image
                          key={index}
                          source={{ uri: obj }}
                          style={styles.tt}
                          resizeMode="contain"
                        />
                      );
                    })
                  : null}
              </TouchableOpacity>
              <ImageView
                images={visimg}
                imageIndex={0}
                visible={visible}
                onRequestClose={() => setIsVisible(false)}
              />
            </>
          ) : null}
        </View>
      </ScrollView>
      <Loader status={loding} />
    </View>
  );
};
export default Salonprofile;
const styles = StyleSheet.create({
  tt: {
    width: wp(28),
    height: hp(15),
    marginRight: wp(2),
  },
  message: {
    width: wp(34),
    height: hp(5),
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
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  textTitle: {
    color: "#282828",
    fontFamily: "Inter_500Medium",
    fontSize: 16,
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
  timeinupt: {
    width: wp(31),
    height: hp(5),
    color: "#B6B6C2",
    fontSize: 12,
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
