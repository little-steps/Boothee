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
} from "react-native";
import React, { useState, useRef, useMemo, useEffect } from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon1 from "react-native-vector-icons/Feather";
import RBSheet from "react-native-raw-bottom-sheet";
import Button from "../../../component/button";
import CheckBox from "@react-native-community/checkbox";
import { useSelector } from "react-redux";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import SplashScreen from "react-native-splash-screen";
import Loader from "../../../component/loader";
import {
  ProfessionalHomeApi,
  GetCategoriesApi,
  FilterApi,
  UpdateTokenApi,
  SearchAPi,
} from "../../../apis";
import messaging from "@react-native-firebase/messaging";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import Toast from "react-native-simple-toast";

const Home = ({ navigation }) => {
  const userData = useSelector((state) => state?.user?.userdata);
  const userType = useSelector((state) => state?.user?.cat);
  const token = useSelector((state) => state?.user?.auth);
  const [loding, setloding] = useState(false);
  const [val, setval] = useState("");
  const [loc, setloc] = useState({});
  const refRBSheet = useRef();
  const [homedata, sethomedata] = useState({});
  const allcat = useSelector((state) => state?.user?.categories);
  const [categoriesData, setcategoriesData] = useState([]);
  const [filtercat, setfiltercat] = useState([]);
  const checkcat = (cats) => {
    const matchedCategories = allcat
      .map((category) => {
        const matchedSubcategories = category?.subcategories.filter(
          (subcategory) => cats?.includes(subcategory?.id)
        );

        if (matchedSubcategories?.length > 0) {
          return {
            category: category.name,
            subcategories: matchedSubcategories,
          };
        }
        return null;
      })
      .filter(Boolean);
    // setsub(matchedCategories);
    return matchedCategories[0]?.category.split(" ")[0];
    // console.log(matchedCategories[0]?.category);
  };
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
  useEffect(() => {
    SplashScreen.hide();
    getcat();
  }, []);
  // const categoriesData = [
  //   {
  //     category: "Hairstylist",
  //     subcategories: [
  //       "Colorist",
  //       "Stylist",
  //       "Updo Specialist",
  //       "Texture Specialist",
  //       "Extensions Specialist",
  //       "Chemical Specialist",
  //       "Bridal Hairstylist",
  //       "Men’s Stylist",
  //       "Natural Hair Stylist",
  //     ],
  //   },
  //   {
  //     category: "Barber",
  //     subcategories: [
  //       "Traditional Barber",
  //       "Fade Specialist",
  //       "Beard Specialist",
  //       "Clipper Cut Specialist",
  //       "Hair Tattoo Artist",
  //       "Hot Towel Shave Specialist",
  //       "Modern Barber",
  //     ],
  //   },
  //   {
  //     category: "Tattoo Artist",
  //     subcategories: [
  //       "Black and Grey Specialist",
  //       "Color Tattoo Artist",
  //       "Realism Artist",
  //       "Traditional Tattoo Artist",
  //       "Neo-Traditional Artist",
  //       "Japanese Tattoo Artist",
  //       "Portrait Artist",
  //       "Biomechanical Artist",
  //       "Watercolor Tattoo Artist",
  //       "Dotwork Artist",
  //       "Geometric Tattoo Artist",
  //       "Minimalist Tattoo Artist",
  //     ],
  //   },
  //   {
  //     category: "Esthetician",
  //     subcategories: [
  //       "Facialist",
  //       "Acne Specialist",
  //       "Waxing Specialist",
  //       "Microdermabrasion Specialist",
  //       "Chemical Peel Specialist",
  //       "Laser Technician",
  //       "Anti-Aging Specialist",
  //       "Body Treatment Specialist",
  //       "Brow and Lash Specialist ",
  //       "Holistic Esthetician",
  //     ],
  //   },
  //   {
  //     category: "Nail Technician",
  //     subcategories: [
  //       "Manicurist",
  //       "Pedicure",
  //       "Gel Nail Specialist",
  //       "Acrylic Nail Specialist",
  //       "Nail Art Specialist",
  //       "Natural Nail Care Specialist",
  //       "Spa Manicurist/Pedicurist",
  //       "Nail Extension Specialist",
  //     ],
  //   },
  //   {
  //     category: "Make up Artist",
  //     subcategories: [
  //       "Bridal Makeup Artist",
  //       "Editorial Makeup Artist",
  //       "Special Effects (SFX) Makeup Artist",
  //       "Airbrush Makeup Artist",
  //       "Celebrity Makeup Artist",
  //       "Theatrical Makeup Artist",
  //       "Film and TV Makeup Artist",
  //       "Everyday Makeup Artist",
  //       "Glam Makeup Artist",
  //       "Cosmetic Tattoo Artist",
  //     ],
  //   },
  //   {
  //     category: "Massage therapist",
  //     subcategories: [
  //       "Swedish Massage Therapist",
  //       "Deep Tissue Massage Therapist",
  //       "Sports Massage Therapist",
  //       "Prenatal Massage Therapist",
  //       "Reflexologist",
  //       "Trigger Point Therapist",
  //       "Hot Stone Massage Therapist",
  //       "Aromatherapy Massage Therapist",
  //       "Thai Massage Therapist",
  //       "Myofascial Release Therapist",
  //       "Lymphatic Drainage Therapist",
  //     ],
  //   },
  //   {
  //     category: "Eyelash technician",
  //     subcategories: [
  //       "Classic Lash Technician",
  //       "Volume Lash Technician",
  //       "Hybrid Lash Technician",
  //       "Lash Lift and Tint Specialist",
  //       "Mega Volume Lash Technician",
  //       "Lash Removal Specialist",
  //       "Lash Health Specialist",
  //     ],
  //   },
  //   {
  //     category: "Loctician",
  //     subcategories: [
  //       "Starter Loc Specialist",
  //       "Maintenance Loctician",
  //       "Interlocking Specialist",
  //       "Loc Extensions Specialist",
  //       "Micro Loc Specialist",
  //     ],
  //   },
  // ];
  console.log(homedata?.topmatches);
  const GetHomeData = (token) => {
    setloding(true);
    ProfessionalHomeApi({ token })
      .then((res) => {
        console.log("------", JSON.stringify(res));
        setloding(false);
        sethomedata(res?.data?.professional);
      })
      .catch((error) => {
        setloding(false);
        console.log("_____home date error______", error);
      });
  };
  const toprender = ({ item }) => (
    <TouchableOpacity
      style={styles.main}
      onPress={() => navigation.navigate("profiledetail", { userid: item.id })}
    >
      <View style={styles.subsub}>
        <ImageBackground
          source={item?.img != "" ? { uri: item?.img } : images.toppic}
          resizeMode="cover"
          imageStyle={{ borderRadius: wp(5) }}
          style={styles.toppic}
        >
          <Image
            source={images.blur}
            style={{ width: wp(42), height: hp(4) }}
            resizeMode="cover"
          />
        </ImageBackground>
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
      <Text style={styles.name}>{item?.name.split(" ")[0]}</Text>
      <Text style={styles.desg}>{checkcat(item.categoriesId)}</Text>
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
  const nearrender = ({ item }) => (
    <TouchableOpacity
      style={styles.main2}
      onPress={() => navigation.navigate("profiledetail", { userid: item.id })}
    >
      <View style={styles.sub2}>
        <ImageBackground
          source={item?.img != "" ? { uri: item?.img } : images.home}
          resizeMode="cover"
          imageStyle={{ borderRadius: wp(5) }}
          style={styles.homeimg2}
        >
          <Image
            source={images.blur}
            style={styles.blur2}
            resizeMode="contain"
          />
        </ImageBackground>
        <Text
          style={{
            position: "absolute",
            bottom: hp(0.6),
            color: Colors.black,
            fontFamily: fonts.regular,
            fontSize: 8,
            left: wp(7),
          }}
        >
          {item?.matchpercentage} % Match
        </Text>
      </View>
      <Text style={styles.name}>{item?.name.split(" ")[0]}</Text>
      <Text style={styles.desg}>{checkcat(item.categoriesId)}</Text>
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
    GetHomeData(token);
  }, []);
  useEffect(() => {
    const fetchFCMToken = async () => {
      try {
        const fcmToken = await messaging().getToken();
        console.log(fcmToken, "=======");

        updateToken(token, fcmToken);
      } catch (error) {
        console.error("Error fetching FCM token:", error);
      }
    };

    fetchFCMToken();
  }, []);
  const updateToken = (token, fcmToken) => {
    // console.log("--", fcmToken);
    setloding(true);
    const data = {
      apptoken: fcmToken,
    };
    UpdateTokenApi({ token, data })
      .then((res) => {
        setloding(false);
      })
      .catch((error) => {
        setloding(false);
      });
  };
  const FiterDatawithApi = (token) => {
    refRBSheet.current.close();
    if (filtercat.length == 0) {
      Toast.show("Please select atleat one expertise");
      return;
    } else if (Object.keys(loc).length == 0) {
      Toast.show("Please select Location");
      return;
    } else {
      const idofrole =
        userType == "professional" ? 1 : userType == "salon" ? 2 : 3;
      const results = filtercat
        ?.map((item) => String(item).replace(",", ""))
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
          const idofroles =
            userType == "professional" ? 1 : userType == "salon" ? 2 : 3;
          setloding(false);
          if (idofroles == 2) {
            const res = data?.role_2;
            sethomedata(res);
          } else {
            const res = data?.role_3;
            sethomedata(res);
          }
          console.log("___2222______", JSON.stringify(res));
        })
        .catch((error) => {
          setloding(false);
          console.log("_____home date error______", error);
        });
    }
  };
  const entercat = (ido) => {
    setfiltercat((prevFilterCat) => {
      if (prevFilterCat.includes(ido)) {
        return prevFilterCat.filter((item) => item !== ido);
      } else {
        return [...prevFilterCat, ido];
      }
    });
  };
  const searchApi = (token) => {
    if (val == "") {
      Toast.show("Please enter value in textbox");
      return;
    } else {
      const idofrole =
        userType == "professional" ? 1 : userType == "salon" ? 2 : 3;
      const data = {
        roleId: idofrole,
        keyword: val,
      };
      setloding(true);
      SearchAPi({ data, token })
        .then((res) => {
          setval("");
          setloding(false);
          console.log("___2222______", JSON.stringify(res));
        })
        .catch((error) => {
          setloding(false);
          setloding(false);
          if (error?.status == 404) {
            Toast.show(error?.data?.message);
          }
        });
    }
  };
  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <TouchableOpacity
        style={[styles.header, { justifyContent: "flex-start" }]}
        onPress={() =>
          navigation.navigate(
            userType == "private" ? "viewprivatesuit" : "viewsaloon"
          )
        }
      >
        <Image
          source={
            userData?.userInformation?.profile != ""
              ? { uri: userData?.userInformation?.profile }
              : images.psp
          }
          style={styles.imgo}
          resizeMode="cover"
        />
        <View
          style={{
            flexDirection: "column",
            alignItems: "flex-start",
            marginLeft: wp(2),
          }}
        >
          <Text style={styles.headtxt}>Hello!</Text>
          <Text style={styles.headtxt1}>{userData?.fullName}</Text>
        </View>
      </TouchableOpacity>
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
            placeholder="Search Professionals"
            placeholderTextColor="#888"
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
      <View
        style={[
          styles.header,
          { marginTop: Platform.OS == "ios" ? hp(0) : hp(1) },
        ]}
      >
        <Text style={styles.top}>Top Matches</Text>
        {/* <Text style={styles.see}>See All</Text> */}
      </View>
      <View style={styles.topview}>
        {homedata?.topmatches?.length > 0 ? (
          <FlatList
            data={homedata?.topmatches}
            renderItem={toprender}
            showsHorizontalScrollIndicator={false}
            horizontal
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
          { marginTop: Platform.OS == "ios" ? hp(0) : hp(2.5) },
        ]}
      >
        <Text style={styles.top}>Near Me</Text>
        <Text
          style={styles.see}
          onPress={() =>
            homedata?.nearme.length > 0
              ? navigation.navigate("seeall", { data: homedata?.nearme })
              : null
          }
        >
          See All
        </Text>
      </View>
      <View style={styles.nextview}>
        {homedata?.nearme?.length > 0 ? (
          <FlatList
            data={homedata?.nearme}
            renderItem={nearrender}
            showsVerticalScrollIndicator={false}
            horizontal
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

      <RBSheet
        ref={refRBSheet}
        useNativeDriver={false}
        closeOnDragDown={true}
        closeOnPressMask={true}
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
              placeholder="Search Location"
              minLength={2}
              listViewDisplayed="auto"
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
                onPress={() => entercat(txt?.id)}
              >
                <Icon1
                  name={
                    filtercat?.includes(txt?.id) ? "check-square" : "square"
                  }
                  size={20}
                  color={"grey"}
                  // style={styles.iconStyle}
                  style={{ marginRight: wp(2) }}
                />
                {/* <CheckBox
                  disabled={true}
                  value={filtercat?.includes(txt?.id) ? true : false}
                  onValueChange={() => console.log("first")}
                  style={{ transform: [{ scaleX: 0.7 }, { scaleY: 0.7 }] }}
                  onCheckColor="#000000"
                  onFillColor="#000000"
                  tintColors={{ true: Colors.main, false: Colors.black }}
                  boxType="square"
                  onAnimationType="one-stroke"
                /> */}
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

export default Home;

const styles = StyleSheet.create({
  root: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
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
    width: wp(22),
    height: wp(10),
  },
  imgo: {
    width: wp(12),
    height: wp(12),
    borderRadius: wp(6),
  },
  input: {
    flex: 1,
    fontSize: 14,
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
    marginTop: hp(2),
  },
  homeimg: {
    width: wp(41),
    height: hp(19),
    justifyContent: "flex-end",
    overflow: "hidden",
    borderRadius: wp(6),
  },
  blur: {
    width: wp(41),
    height: hp(4),
    overflow: "hidden",
  },
  main: {
    width: wp(42),
    height: hp(28),
    marginRight: wp(5),
    marginTop: hp(1),
    // marginBottom: hp(2),
  },
  sub: {
    width: wp(41),
    height: hp(19),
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

  homeimg2: {
    width: wp(27),
    height: hp(13),
    justifyContent: "flex-end",
    overflow: "hidden",
    borderRadius: wp(3),
  },
  blur2: {
    width: wp(27),
    height: hp(2.6),
    overflow: "hidden",
  },
  main2: {
    width: wp(27),
    height: hp(21),
    marginBottom: hp(2),
    marginRight: wp(5),
  },
  subsub: {
    width: wp(42),
    height: hp(28),
    marginRight: wp(10),
    overflow: "hidden",
    borderRadius: wp(3),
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
  toppic: {
    width: wp(42),
    height: hp(29),
    borderRadius: wp(5),
    justifyContent: "flex-end",
    alignItems: "center",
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
});
