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
import React, { useState, useEffect, useRef } from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import RBSheet from "react-native-raw-bottom-sheet";
import CheckBox from "@react-native-community/checkbox";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import { useSelector } from "react-redux";
import SplashScreen from "react-native-splash-screen";
import {
  ProfessionalHomeApi,
  UpdateTokenApi,
  GetUserLatLongHomeAPI,
} from "../../../apis";
import Loader from "../../../component/loader";
import Toast from "react-native-simple-toast";

import messaging from "@react-native-firebase/messaging";

const Prohome = ({ navigation }) => {
  const userData = useSelector((state) => state?.user?.userdata);
  const token = useSelector((state) => state?.user?.auth);
  // console.log(",,,", token);
  const [locationList, setLocationList] = useState([]);
  useEffect(() => {
    SplashScreen.hide();
  }, []);
  const refRBSheet = useRef();
  const [btn, setbtn] = useState("Salons");
  const [password, setpassword] = useState("");
  const [loc, setloc] = useState("");
  const [loding, setloding] = useState(false);
  const [salon, setsalon] = useState([]);
  const [privates, setprivates] = useState([]);
  const categoriesData = [
    {
      category: "Hairstylist",
      subcategories: [
        "Colorist",
        "Stylist",
        "Updo Specialist",
        "Texture Specialist",
        "Extensions Specialist",
        "Chemical Specialist",
        "Bridal Hairstylist",
        "Men’s Stylist",
        "Natural Hair Stylist",
      ],
    },
    {
      category: "Barber",
      subcategories: [
        "Traditional Barber",
        "Fade Specialist",
        "Beard Specialist",
        "Clipper Cut Specialist",
        "Hair Tattoo Artist",
        "Hot Towel Shave Specialist",
        "Modern Barber",
      ],
    },
    {
      category: "Tattoo Artist",
      subcategories: [
        "Black and Grey Specialist",
        "Color Tattoo Artist",
        "Realism Artist",
        "Traditional Tattoo Artist",
        "Neo-Traditional Artist",
        "Japanese Tattoo Artist",
        "Portrait Artist",
        "Biomechanical Artist",
        "Watercolor Tattoo Artist",
        "Dotwork Artist",
        "Geometric Tattoo Artist",
        "Minimalist Tattoo Artist",
      ],
    },
    {
      category: "Esthetician",
      subcategories: [
        "Facialist",
        "Acne Specialist",
        "Waxing Specialist",
        "Microdermabrasion Specialist",
        "Chemical Peel Specialist",
        "Laser Technician",
        "Anti-Aging Specialist",
        "Body Treatment Specialist",
        "Brow and Lash Specialist ",
        "Holistic Esthetician",
      ],
    },
    {
      category: "Nail Technician",
      subcategories: [
        "Manicurist",
        "Pedicure",
        "Gel Nail Specialist",
        "Acrylic Nail Specialist",
        "Nail Art Specialist",
        "Natural Nail Care Specialist",
        "Spa Manicurist/Pedicurist",
        "Nail Extension Specialist",
      ],
    },
    {
      category: "Make up Artist",
      subcategories: [
        "Bridal Makeup Artist",
        "Editorial Makeup Artist",
        "Special Effects (SFX) Makeup Artist",
        "Airbrush Makeup Artist",
        "Celebrity Makeup Artist",
        "Theatrical Makeup Artist",
        "Film and TV Makeup Artist",
        "Everyday Makeup Artist",
        "Glam Makeup Artist",
        "Cosmetic Tattoo Artist",
      ],
    },
    {
      category: "Massage therapist",
      subcategories: [
        "Swedish Massage Therapist",
        "Deep Tissue Massage Therapist",
        "Sports Massage Therapist",
        "Prenatal Massage Therapist",
        "Reflexologist",
        "Trigger Point Therapist",
        "Hot Stone Massage Therapist",
        "Aromatherapy Massage Therapist",
        "Thai Massage Therapist",
        "Myofascial Release Therapist",
        "Lymphatic Drainage Therapist",
      ],
    },
    {
      category: "Eyelash technician",
      subcategories: [
        "Classic Lash Technician",
        "Volume Lash Technician",
        "Hybrid Lash Technician",
        "Lash Lift and Tint Specialist",
        "Mega Volume Lash Technician",
        "Lash Removal Specialist",
        "Lash Health Specialist",
      ],
    },
    {
      category: "Loctician",
      subcategories: [
        "Starter Loc Specialist",
        "Maintenance Loctician",
        "Interlocking Specialist",
        "Loc Extensions Specialist",
        "Micro Loc Specialist",
      ],
    },
  ];
  const toprender = ({ item }) => (
    <TouchableOpacity
      key={item?.id}
      style={styles.main}
      onPress={() =>
        navigation.navigate(
          btn === "Salons" ? "salonprofile" : "privateprofiledetail",
          { userId: item?.id }
        )
      }
    >
      <ImageBackground
        source={item?.img != "" ? { uri: item?.img } : images.private}
        resizeMode="contian"
        imageStyle={{ borderRadius: wp(5) }}
        style={styles.toppic}
      >
        <Image
          source={images.blur2}
          style={{ width: wp(42), height: hp(4) }}
          resizeMode="contian"
        />
      </ImageBackground>
      <Text
        style={{
          position: "absolute",
          bottom: hp(0),
          color: Colors.white,
          fontFamily: fonts.regular,
          fontSize: 12,
          left: wp(12),
        }}
      >
        {item?.matchpercentage} % Match
      </Text>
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
  const nearrender = ({ item }) => (
    <TouchableOpacity
      key={item?.id}
      style={styles.main2}
      onPress={() =>
        navigation.navigate(
          btn === "Salons" ? "salonprofile" : "privateprofiledetail",
          { userId: item?.id }
        )
      }
    >
      <View style={styles.sub2}>
        <ImageBackground
          source={item?.img != "" ? { uri: item?.img } : images.private}
          resizeMode="cover"
          imageStyle={{ borderRadius: wp(5) }}
          style={styles.homeimg2}
        >
          <Image
            source={images.blur2}
            style={styles.blur2}
            resizeMode="contain"
          />
        </ImageBackground>
        <Text
          style={{
            position: "absolute",
            bottom: hp(0.6),
            color: Colors.white,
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
        <Text style={styles.loc}>{item?.name}</Text>
      </View>
    </TouchableOpacity>
  );
  useEffect(() => {
    GetHomeData(token);
  }, []);

  const GetHomeData = async (token) => {
    setloding(true);
    await ProfessionalHomeApi({ token })
      .then((res) => {
        console.log("////", JSON.stringify(res.data));
        setsalon(res.data?.salon);
        setprivates(res.data?.privatesuite);
        LatLongDataAPI(token);
        setloding(false);
      })
      .catch((error) => {
        setloding(false);
        console.log("_____error In Home Api______", error);
      });
  };
  useEffect(() => {
    const fetchData = async () => {
      let fcmToken = await messaging().getToken();
      await updateToken(token, fcmToken);
    };
    fetchData();
  }, []);
  const updateToken = async (token, fcmToken) => {
    const data = {
      apptoken: fcmToken,
    };
    await UpdateTokenApi({ token, data })
      .then((res) => {
        console.log("Toeknsss", res);
      })
      .catch((error) => {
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
        console.log("reslatlong", res);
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
          };
        });
        setLocationList(formattedLocations);
      })
      .catch((error) => {
        console.log("_____error in Token API______", error);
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
        <TouchableOpacity
          style={[styles.header, { justifyContent: "flex-start" }]}
          onPress={() => navigation.navigate("proprofiledetail")}
        >
          <Image
            source={
              userData?.userInformation?.profile != ""
                ? { uri: userData?.userInformation?.profile }
                : images.man
            }
            style={styles.img1}
            resizeMode="contain"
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
          <Icon
            name="search"
            size={20}
            color={"grey"}
            style={styles.iconStyle}
          />
          <TextInput
            style={styles.input}
            onChangeText={() => console.log("first")}
            value={password}
            placeholder={`Search ${btn}`}
            placeholderTextColor="#888"
          />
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
        <Text style={styles.see} onPress={() => navigation.navigate("seepro")}>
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
      <RBSheet
        ref={refRBSheet}
        useNativeDriver={false}
        closeOnDragDown={true}
        closeOnPressMask={true}
        height={hp(57)}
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
          <View
            style={[styles.inputContainer, { width: wp(90), marginTop: hp(1) }]}
          >
            <TextInput
              style={styles.input}
              onChangeText={(txt) => setloc(txt)}
              value={loc}
              placeholder="Enter Location Here"
              placeholderTextColor="#B6B6C2"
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
            {categoriesData.map((txt) => (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  width: wp(40),
                }}
              >
                <CheckBox
                  disabled={false}
                  value={true}
                  onValueChange={() => console.log("first")}
                  style={{ transform: [{ scaleX: 0.7 }, { scaleY: 0.7 }] }}
                  onCheckColor="#000000"
                  onFillColor="#000000"
                  tintColors={{ true: Colors.main, false: Colors.black }}
                />
                <Text
                  style={{
                    fontSize: 12,
                    fontFamily: fonts.regular,
                    color: "black",
                  }}
                >
                  {txt.category}
                </Text>
              </View>
            ))}
          </View>

          <Button text="Search" top="4" />
        </View>
      </RBSheet>
      <Loader status={loding} />
    </View>
  );
};

export default Prohome;

const styles = StyleSheet.create({
  root: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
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
    height: hp(2.68),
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
