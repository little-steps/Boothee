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
import React, { useState, useRef } from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import RBSheet from "react-native-raw-bottom-sheet";
import Button from "../../../component/button";
import CheckBox from "@react-native-community/checkbox";
import { useSelector } from "react-redux";
import Colors, { images, fonts } from "../../../constant";

const Seeall = () => {
  const userType = useSelector((state) => state?.user?.cat);

  const [password, setpassword] = useState("");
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
  const refRBSheet = useRef();
  const toprender = () => (
    <View
      style={styles.main}
      onPress={() => navigation.navigate("profiledetail")}
    >
      <ImageBackground
        source={images.toppic}
        resizeMode="cover"
        imageStyle={{ borderRadius: wp(5) }}
        style={styles.toppic}
      >
        <Image
          source={images.blur2}
          style={{ width: wp(42), height: hp(4) }}
          resizeMode="cover"
        />
      </ImageBackground>
      <Text
        style={{
          position: "absolute",
          bottom: hp(10.7),
          color: Colors.white,
          fontFamily: fonts.regular,
          fontSize: 12,
          left: wp(12),
        }}
      >
        90 % Match
      </Text>
      <Text style={styles.name}>Andi Lane</Text>
      <Text style={styles.desg}>Cosmetologist</Text>
      <View
        style={[
          styles.header,
          { justifyContent: "flex-start", marginTop: hp(0.4) },
        ]}
      >
        <Icon name="location-pin" size={15} color={Colors.black} />
        <Text style={styles.loc}>Los Angeles, CA</Text>
      </View>
    </View>
  );
  return (
    <View style={styles.root}>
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
            placeholder="Search Professionals"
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
        <FlatList
          data={[1, 2, 3, 4, 5, 6]}
          renderItem={toprender}
          showsVerticalScrollIndicator={false}
          numColumns={2}
        />
      </View>

      <RBSheet
        ref={refRBSheet}
        useNativeDriver={false}
        closeOnDragDown={true}
        closeOnPressMask={true}
        animationDuration={250}
        height={hp(68)}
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
          <View
            style={[styles.inputContainer, { width: wp(90), marginTop: hp(1) }]}
          >
            <TextInput
              style={styles.input}
              onChangeText={() => console.log("first")}
              value={password}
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
          <Text style={[styles.labelnet, { marginTop: hp(2) }]}>
            Availability Days
          </Text>

          <View style={styles.week}>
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
          </View>
          <Button text="Search" top="1" />
        </View>
      </RBSheet>
    </View>
  );
};

export default Seeall;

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
    flex: 1,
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
    height: hp(39),
    marginRight: wp(5),
    marginTop: hp(1),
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
