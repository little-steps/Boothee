import {
  StyleSheet,
  TextInput,
  Image,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  StatusBar,
  Platform,
  Alert,
  Modal,
} from "react-native";
import React, { useState, useEffect, useRef } from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon3 from "react-native-vector-icons/Entypo";
import RBSheet from "react-native-raw-bottom-sheet";
import CheckBox from "@react-native-community/checkbox";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import { useSelector, useDispatch } from "react-redux";
import SplashScreen from "react-native-splash-screen";
import Icon1 from "react-native-vector-icons/Feather";
import Icon10 from "react-native-vector-icons/Octicons";
import FastImage from "react-native-fast-image";
import { userAction } from "../../../component/redux/userdata";

import {
  ProfessionalHomeApi,
  UpdateTokenApi,
  GetUserLatLongHomeAPI,
  GetCategoriesApi,
  FilterApi,
  SearchAPi,
} from "../../../apis";
import Loader from "../../../component/loader";
import Toast from "react-native-simple-toast";
import messaging from "@react-native-firebase/messaging";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { LogoutFun } from "../../../component/logout";

const Prohome = ({ navigation }) => {
  const logout = LogoutFun();
  const dispatch = useDispatch();
  const userData = useSelector((state) => state?.user?.userdata);
  const token = useSelector((state) => state?.user?.auth);
  const [locationList, setLocationList] = useState([]);
  const userType = useSelector((state) => state?.user?.cat);
  const [modalVisible, setmodalVisible] = useState(false);
  const popme = useSelector((state) => state?.user?.popme);

  useEffect(() => {
    SplashScreen.hide();
    setTimeout(() => {
      getcat();
    }, 400);
  }, []);
  const refRBSheet = useRef();
  const [btn, setbtn] = useState("Salons");
  const [val, setval] = useState("");
  const [loc, setloc] = useState({});
  const [loding, setloding] = useState(false);
  const [salon, setsalon] = useState([]);
  const [privates, setprivates] = useState([]);
  const [categoriesData, setcategoriesData] = useState([]);
  const [filtercat, setfiltercat] = useState([]);
  const toprender = ({ item, index }) => (
    <TouchableOpacity
      key={index}
      style={styles.main}
      onPress={() =>
        navigation.navigate(
          btn === "Salons" ? "salonprofile" : "privateprofiledetail",
          { userId: item?.id }
        )
      }
    >
      <View style={styles.subsub}>
        <FastImage
          // source={item?.img != "" ? { uri: item?.img } : images.private}
          // resizeMode="cover"
          imageStyle={{ borderRadius: wp(5) }}
          style={styles.toppic}
          source={
            item?.img != ""
              ? {
                  uri: item?.img,
                  priority: FastImage.priority.high,
                }
              : images.private
          }
          resizeMode={FastImage.resizeMode.cover}
        >
          <Image
            source={images.blur}
            style={{ width: wp(42), height: hp(4) }}
            resizeMode="contian"
          />
        </FastImage>
        <Text
          style={{
            position: "absolute",
            bottom: hp(0.5),
            color: Colors.black,
            fontFamily: fonts.regular,
            fontSize: 12,
            left: wp(12),
          }}
        >
          {item?.matchpercentage} % Match
        </Text>
      </View>
      <Text style={styles.name}>{item?.name}</Text>
      <View
        style={[
          styles.header,
          { justifyContent: "flex-start", marginTop: hp(0.4) },
        ]}
      >
        <Icon name="location-pin" size={15} color={Colors.black} />
        <Text style={styles.loc}>{item?.location}</Text>
      </View>
    </TouchableOpacity>
  );
  const nearrender = ({ item, index }) => (
    <TouchableOpacity
      key={index}
      style={styles.main2}
      onPress={() =>
        navigation.navigate(
          btn === "Salons" ? "salonprofile" : "privateprofiledetail",
          { userId: item?.id }
        )
      }
    >
      <View style={styles.sub2}>
        <FastImage
          // source={item?.img != "" ? { uri: item?.img } : images.private}
          source={
            item?.img != ""
              ? {
                  uri: item?.img,
                  priority: FastImage.priority.high,
                }
              : images.private
          }
          // resizeMode="cover"
          resizeMode={FastImage.resizeMode.cover}
          imageStyle={{ borderRadius: wp(5) }}
          style={styles.homeimg2}
        >
          <Image source={images.blur} style={styles.blur2} resizeMode="cover" />
        </FastImage>
        <Text
          style={{
            position: "absolute",
            bottom: hp(0.5),
            color: Colors.black,
            fontFamily: fonts.regular,
            fontSize: 8,
            left: wp(7),
          }}
        >
          {item?.matchpercentage} % Match
        </Text>
      </View>
      <Text style={styles.name}>{item?.name}</Text>
      <View
        style={[
          styles.header,
          { justifyContent: "flex-start", marginTop: hp(0.4) },
        ]}
      >
        <Icon name="location-pin" size={15} color={Colors.black} />
        <Text style={styles.loc}>{item?.location}</Text>
      </View>
    </TouchableOpacity>
  );
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      GetHomeData(token);
    });
    return unsubscribe;
  }, []);
  const getcat = () => {
    GetCategoriesApi({})
      .then((res) => {
        const datres = res?.data;
        setcategoriesData(datres?.categories);
      })
      .catch((error) => {
        seterr(error?.message);
      });
  };
  const GetHomeData = async (token) => {
    setloding(true);
    await ProfessionalHomeApi({ token })
      .then((res) => {
        setsalon(res.data?.salon);
        setprivates(res.data?.privatesuite);
        setloding(false);
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        setloding(false);
        console.log("_____error In Home Api______", error);
      });
  };
  useEffect(() => {
    const fetchData = async () => {
      let fcmToken = await messaging().getToken();
      // console.log("/", fcmToken);
      await updateToken(token, fcmToken);
    };
    fetchData();
    setTimeout(() => {
      LatLongDataAPI(token);
    }, 300);
  }, []);
  const updateToken = async (token, fcmToken) => {
    const data = {
      apptoken: fcmToken,
    };
    await UpdateTokenApi({ token, data })
      .then((res) => {
        // console.log("Toeknsss", res);
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        console.log("_____error in Token API______", error);
      });
  };
  const LatLongDataAPI = async (token) => {
    const [latString, longString] =
      userData?.userInformation?.locCoordinates.split(",");
    const lat = parseFloat(latString);
    const long = parseFloat(longString);
    const data = {
      lat: lat,
      lng: long,
    };
    await GetUserLatLongHomeAPI({ token, data })
      .then((res) => {
        const combinedData = [
          ...res?.data?.salons,
          ...res?.data?.privateSuites,
        ];
        const formattedLocations = combinedData?.map((item, index) => {
          const [lat, long] = item.locCoordinates.split(",").map(Number);

          return {
            id: index + 1,
            lat: lat,
            long: long,
            userId: item?.userId,
            roleId: item?.User?.roleId,
            name: item?.name,
          };
        });
        setLocationList(formattedLocations);
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        console.log("_____error in Token API______", error);
      });
  };
  const entercat = (ido) => {
    setfiltercat((prevFilterCat) => {
      if (prevFilterCat.some((item) => item.id == ido.id)) {
        return prevFilterCat.filter((item) => item.id !== ido.id);
      } else {
        return [...prevFilterCat, ido];
      }
    });
  };
  const FiterDatawithApi = (token) => {
    if (filtercat.length == 0) {
      Toast.show("Please select atleat one expertise");
      return;
    } else if (Object.keys(loc).length == 0) {
      Toast.show("Please select Location");
      return;
    } else {
      refRBSheet.current.close();
      const idofrole =
        userType == "professional" ? 1 : userType == "salon" ? 2 : 3;
      const results = filtercat
        ?.flatMap((category) => category?.subcategories || [])
        .map((subcat) => subcat.id)
        .join(",");
      const currentlat = `${loc?.lat},${loc?.lng}`;
      const data = {
        roleId: idofrole,
        categoryIds: results,
        location: currentlat,
      };
      setloding(true);
      FilterApi({ data, token })
        .then((res) => {
          setloding(false);
          setsalon(res.data?.salon);
          setprivates(res.data?.privatesuite);
        })
        .catch((error) => {
          if (error?.message == "Invalid or expired token") {
            logout();
          }
          setloding(false);
          console.log("_____home date error______", error);
        });
    }
  };
  const searchApi = (token) => {
    if (val == "") {
      Toast.show("Please enter value in textbox");
      return;
    } else {
      const idofroles =
        userType == "professional" ? 1 : userType == "salon" ? 2 : 3;
      const data = {
        roleId: idofroles,
        keyword: val,
      };
      setloding(true);
      SearchAPi({ data, token })
        .then((res) => {
          console.log(res, "{{{{{");
          setsalon(res.data?.salon);
          setprivates(res.data?.privatesuite);
          setloding(false);
        })
        .catch((error) => {
          if (error?.message == "No users found") {
            setsalon([]);
            setprivates([]);
          }
          if (error?.message == "Invalid or expired token") {
            logout();
          }
          setloding(false);
          if (error?.status == 404) {
            Toast.show(error?.data?.message);
          }
        });
    }
  };

  useEffect(() => {
    if (popme == false) {
      setmodalVisible(true);
    }
  }, []);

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
        <TouchableOpacity
          style={[styles.header, { justifyContent: "flex-start" }]}
          onPress={() => navigation.navigate("proprofiledetail")}
        >
          <Image
            source={
              userData?.userInformation?.profile != ""
                ? { uri: userData?.userInformation?.profile }
                : images.psp
            }
            style={styles.img1}
            resizeMode="cover"
          />
          <View
            style={{
              flexDirection: "column",
              marginLeft: wp(2),
              alignItems: "flex-start",
            }}
          >
            <Text style={styles.headtxt}>Hello!</Text>
            <Text style={styles.headtxt1}>{userData?.fullName}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() =>
            locationList?.length > 0
              ? navigation.navigate("maplocation", {
                  cords: locationList,
                })
              : null
          }
        >
          <Image
            source={images.global}
            style={styles.img2}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      <View
        style={[
          styles.header,
          { marginVertical: Platform.OS == "ios" ? hp(1) : hp(2) },
        ]}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            onChangeText={(txt) => setval(txt)}
            value={val}
            placeholder={`Search ${btn} by Name`}
            placeholderTextColor="#888"
            onSubmitEditing={() => searchApi(token)}
            returnKeyType="search"
          />
          <TouchableOpacity
            style={{ padding: 4 }}
            onPress={() => searchApi(token)}
          >
            <Icon
              name="search"
              size={20}
              color={"grey"}
              style={styles.iconStyle}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={() => refRBSheet.current.open()}>
          <Image
            source={images.filter}
            style={styles.img}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      <View style={styles.button}>
        <TouchableOpacity
          style={[
            styles.btn,
            { backgroundColor: btn === "Salons" ? Colors.white : null },
          ]}
          onPress={() => setbtn("Salons")}
        >
          <Text style={styles.btntxt}>Salons</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.btn,
            { backgroundColor: btn === "Private Suites" ? Colors.white : null },
          ]}
          onPress={() => setbtn("Private Suites")}
        >
          <Text style={styles.btntxt}>Private Suites</Text>
        </TouchableOpacity>
      </View>
      <View
        style={[
          styles.header,
          { marginTop: Platform.OS == "ios" ? hp(0) : hp(1) },
        ]}
      >
        <Text style={styles.top}>Top Matches</Text>
        {/* <Text style={styles.see}>See All</Text> */}
      </View>
      <View
        style={[
          styles.topview,
          { marginTop: Platform.OS == "ios" ? hp(1) : hp(1) },
        ]}
      >
        {btn == "Salons" && salon?.topmatches?.length > 0 ? (
          <FlatList
            data={salon?.topmatches}
            renderItem={toprender}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => String(index)}
          />
        ) : btn == "Private Suites" && privates?.topmatches?.length > 0 ? (
          <FlatList
            data={privates?.topmatches}
            renderItem={toprender}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => String(index)}
          />
        ) : (
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              marginTop: hp(10),
            }}
          >
            <Text>No Data To Show</Text>
          </View>
        )}
      </View>
      <View
        style={[
          styles.header,
          { marginTop: Platform.OS == "ios" ? hp(0) : hp(1) },
        ]}
      >
        <Text style={styles.top}>Near Me</Text>
        <Text
          style={styles.see}
          onPress={() =>
            btn == "Salons"
              ? salon?.nearme.length > 0
                ? navigation.navigate("seepro", {
                    data: salon?.nearme,
                    salon: true,
                  })
                : null
              : privates?.nearme.length > 0
              ? navigation.navigate("seepro", {
                  data: privates?.nearme,
                  salon: false,
                })
              : null
          }
        >
          See All
        </Text>
      </View>
      <View style={styles.nextview}>
        {btn == "Salons" && salon?.nearme?.length > 0 ? (
          <FlatList
            data={salon?.nearme}
            renderItem={nearrender}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => String(index)}
          />
        ) : btn == "Private Suites" && privates?.nearme?.length > 0 ? (
          <FlatList
            data={privates?.nearme}
            renderItem={nearrender}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => String(index)}
          />
        ) : (
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              marginTop: hp(10),
            }}
          >
            <Text>No Data To Show</Text>
          </View>
        )}
      </View>
      <Modal animationType="slide" transparent={true} visible={modalVisible}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text
              style={{
                fontSize: 16,
                color: Colors.black,
                fontFamily: fonts.semibold,
                textAlign: "center",
              }}
            >
              Congrats—You’re One of the First.{" "}
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
              }}
            >
              <Icon10 name={"dot-fill"} size={20} color={Colors.main} />
              <Text
                style={{
                  fontSize: 14,
                  color: Colors.black,
                  fontFamily: fonts.medium,
                  marginLeft: wp(1.5),
                }}
              >
                You just joined Boothee early—and that means you’ll be first in
                line for matches in your city.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
              }}
            >
              <Icon10 name={"dot-fill"} size={20} color={Colors.main} />
              <Text
                style={{
                  fontSize: 14,
                  color: Colors.black,
                  fontFamily: fonts.medium,
                  marginLeft: wp(1.5),
                }}
              >
                No listings. No begging for jobs. Just swipe, match, and work.
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
              }}
            >
              <Icon10 name={"dot-fill"} size={20} color={Colors.main} />
              <Text
                style={{
                  fontSize: 14,
                  color: Colors.black,
                  fontFamily: fonts.medium,
                  marginLeft: wp(1.5),
                }}
              >
                Thanks for riding with us from the beginning. Let’s get you
                booked.
              </Text>
            </View>
            <TouchableOpacity
              style={{
                width: wp(30),
                height: hp(5),
                borderRadius: wp(5),
                backgroundColor: Colors.main,
                alignItems: "center",
                justifyContent: "center",
                alignSelf: "center",
                marginTop: hp(1),
              }}
              onPress={() => {
                setmodalVisible(false), dispatch(userAction.popMesg(true));
              }}
            >
              <Text
                style={{
                  fontSize: 16,
                  color: Colors.white,
                  fontFamily: fonts.semibold,
                  textAlign: "center",
                }}
              >
                Get Started
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      <RBSheet
        ref={refRBSheet}
        useNativeDriver={false}
        closeOnDragDown={true}
        // closeOnPressMask={false}
        animationDuration={250}
        height={hp(54)}
        keyboardBehavior="extend"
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
          animationType: "fade",
          statusBarTranslucent: true,
        }}
        customAvoidingViewProps={{
          enabled: false,
        }}
      >
        <View style={styles.mainbottom}>
          <Text style={styles.sheettitle}>Filters</Text>
          <Text style={styles.labelnet}>Location</Text>
          <View style={styles.inputContainerd}>
            <Icon
              name="search"
              size={20}
              color={"grey"}
              style={styles.iconStyle}
            />
            <GooglePlacesAutocomplete
              placeholder="Enter Location"
              minLength={2}
              // listViewDisplayed="auto"
              returnKeyType={"default"}
              fetchDetails={true}
              keyboardShouldPersistTaps={"handled"}
              enablePoweredByContainer={false}
              styles={{
                textInputContainer: {
                  backgroundColor: "transparent",
                },
                textInput: {
                  marginLeft: 0,
                  marginRight: 0,
                  marginTop: 0,
                  marginBottom: 0,
                  color: "#5d5d5d",
                  fontSize: 14,
                  paddingLeft: wp(1),
                },
                predefinedPlacesDescription: {
                  color: "#1faadb",
                },
                listView: {
                  position: "absolute",
                  top: 50, // adjust this value to move the list down if necessary
                  width: "90%", // or wp(90) if using widthPercentage
                  borderRadius: 10,
                  backgroundColor: "white",
                  elevation: 5,
                },
              }}
              query={{
                key: "AIzaSyAI-CFlK9DidWoWRwjbFq8_nzLO0lrs9y4",
                language: "en",
              }}
              onPress={(data, details = null) => {
                setloc(details?.geometry?.location);
              }}
            />
          </View>
          <Text style={[styles.labelnet, { marginTop: hp(2) }]}>Expertise</Text>
          <View
            style={[
              styles.inputContainer,
              {
                width: wp(90),
                height: hp(22),
                marginTop: hp(1),
                flexWrap: "wrap",
              },
            ]}
          >
            {categoriesData?.map((txt) => (
              <TouchableOpacity
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  width: wp(40),
                  marginBottom: hp(1.5),
                }}
                onPress={() => entercat(txt)}
              >
                <Icon1
                  name={
                    filtercat?.some((item) => item.id == txt.id)
                      ? "check-square"
                      : "square"
                  }
                  size={20}
                  color={"grey"}
                  style={{ marginRight: wp(2) }}
                />
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: fonts.regular,
                    color: "black",
                  }}
                >
                  {txt?.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Button text="Search" top="3" mov={() => FiterDatawithApi(token)} />
        </View>
      </RBSheet>
      <Loader status={loding} />
    </View>
  );
};

export default Prohome;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    // justifyContent: "center",
    paddingTop: hp(27),
  },
  modalContent: {
    height: hp("34"), // Responsive height
    backgroundColor: "#F0ECE6",
    justifyContent: "space-evenly",
    padding: wp("5%"),
    borderRadius: wp(2),
    width: wp(90),
    paddingVertical: hp(1),
    paddingHorizontal: wp(4),
  },
  root: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5.5),
  },
  inputContainerd: {
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    width: wp("90%"),
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: wp(2),
    borderRadius: wp(3),
    height: hp(6),
    zIndex: 1,
  },
  subsub: {
    width: wp(42),
    height: hp(28),
    marginRight: wp(10),
    overflow: "hidden",
    borderRadius: wp(3),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  img: {
    width: wp(12),
    height: wp(12),
  },
  img1: {
    width: wp(12),
    height: wp(12),
    borderWidth: 0.5,
    borderColor: Colors.temp,
    borderRadius: wp(6),
  },
  img2: {
    width: wp(6),
    height: wp(6),
  },
  input: {
    flex: 1,
    fontSize: 14,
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
  topview: {
    width: wp(90),
    height: hp(38.5),
    marginTop: hp(1),
  },
  nextview: {
    width: wp(90),
    marginTop: hp(1),
  },
  homeimg: {
    width: wp(41),
    height: hp(19),
    justifyContent: "flex-end",
    overflow: "hidden",
    borderRadius: wp(6),
  },
  toppic: {
    width: wp(42),
    height: hp(29),
    borderRadius: wp(5),
    justifyContent: "flex-end",
    alignItems: "center",
  },
  blur: {
    width: wp(42),
    height: hp(5),
    overflow: "hidden",
  },
  main: {
    width: wp(42),
    height: hp(28),
    marginRight: wp(5),
    marginTop: hp(0.5),
  },
  sub: {
    width: wp(41),
    height: Platform.OS == "ios" ? hp(18) : hp(19),
    marginRight: wp(10),
    overflow: "hidden",
    borderRadius: wp(5),
  },
  name: {
    fontSize: 14,
    color: Colors.black,
    fontFamily: fonts.medium,
    letterSpacing: 1,
    marginTop: hp(1.5),
  },
  desg: {
    fontSize: 12,
    color: Colors.main,
    fontFamily: fonts.regular,
  },
  loc: {
    fontSize: 10,
    color: Colors.temp,
    fontFamily: fonts.regular,
    marginLeft: wp(0.5),
  },

  headtxt: {
    fontSize: 14,
    color: "#B6B6C2",
    fontFamily: fonts.regular,
    top: hp(0.5),
  },
  headtxt1: {
    fontSize: 18,
    color: Colors.black,
    fontFamily: fonts.medium,
  },
  homeimg2: {
    width: wp(27),
    height: hp(13),
    justifyContent: "flex-end",
    overflow: "hidden",
    borderRadius: wp(3),
  },
  blur2: {
    width: wp(27),
    height: hp(2.683),
    overflow: "hidden",
  },
  main2: {
    width: wp(27),
    height: hp(21),
    marginBottom: hp(2),
    marginRight: wp(5),
  },
  sub2: {
    width: wp(27),
    height: hp(13),
    marginRight: wp(10),
    overflow: "hidden",
    borderRadius: wp(3),
  },
  name2: {
    fontSize: 14,
    color: Colors.black,
    fontFamily: fonts.medium,
    letterSpacing: 1,
    marginTop: hp(0.3),
  },
  desg2: {
    fontSize: 12,
    color: Colors.main,
    fontFamily: fonts.regular,
  },
  loc2: {
    fontSize: 10,
    color: Colors.temp,
    fontFamily: fonts.regular,
    marginLeft: wp(0.5),
  },
  sheettitle: {
    fontSize: 16,
    textAlign: "center",
    color: Colors.black,
    fontFamily: fonts.semibold,
  },
  labelnet: {
    fontSize: 14,
    color: Colors.black,
    fontFamily: fonts.regular,
  },
  mainbottom: {
    flex: 1,
    backgroundColor: "#FAF8F7",
    paddingHorizontal: wp(5),
  },
  week: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: hp(1),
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
  btn: {
    width: wp(28),
    borderRadius: wp(10),
    alignItems: "center",
    justifyContent: "center",
    height: hp(3),
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.inputback,
    borderRadius: wp(10),
    alignSelf: "center",
    justifyContent: "space-between",
    paddingVertical: wp(1),
    paddingHorizontal: wp(1),
    elevation: 3,
  },
  btntxt: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: Colors.black,
  },
});
