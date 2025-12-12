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
import React from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import FastImage from "react-native-fast-image";

import Colors, { images, fonts } from "../../../constant";
import { useSelector } from "react-redux";

const Seepro = ({ navigation, route }) => {
  const allcat = useSelector((state) => state?.user?.categories);
  console.log(route?.params?.salon);
  const sta = route?.params?.salon;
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
  // const nearrender = ({ item }) => (
  //   <TouchableOpacity
  //     style={styles.main2}
  //     onPress={() => navigation.navigate("profiledetail", { userid: item.id })}
  //   >
  //     <View style={styles.sub2}>
  //       <ImageBackground
  //         source={item?.img != "" ? { uri: item?.img } : images.home}
  //         resizeMode="cover"
  //         imageStyle={{ borderRadius: wp(5) }}
  //         style={styles.homeimg2}
  //       >
  //         <Image
  //           source={images.blur2}
  //           style={styles.blur2}
  //           resizeMode="contain"
  //         />
  //       </ImageBackground>
  //       <Text
  //         style={{
  //           position: "absolute",
  //           bottom: hp(0.6),
  //           color: Colors.white,
  //           fontFamily: fonts.regular,
  //           fontSize: 8,
  //           left: wp(7),
  //         }}
  //       >
  //         {item?.matchpercentage} % Match
  //       </Text>
  //     </View>
  //     <Text style={styles.name}>{item?.name.split(" ")[0]}</Text>
  //     {/* <Text style={styles.desg}>{checkcat(item.categoriesId)}</Text> */}
  //     <View style={[styles.header, { justifyContent: "flex-start" }]}>
  //       <Icon name="location-pin" size={15} color={Colors.black} />
  //       <Text style={styles.loc}>{item?.location}</Text>
  //     </View>
  //   </TouchableOpacity>
  // );
  const nearrender = ({ item }) => (
    <TouchableOpacity
      key={item?.id}
      style={styles.main2}
      onPress={() =>
        navigation.navigate(sta ? "salonprofile" : "privateprofiledetail", {
          userId: item?.id,
        })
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
            bottom: hp(1.5),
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
  return (
    <View style={styles.root}>
      <View
        style={[
          styles.header,
          {
            marginTop: Platform.OS == "ios" ? hp(0) : hp(1),
            marginBottom: hp(2),
          },
        ]}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.top}>Near Me</Text>
        <View style={{ width: wp(10) }} />
      </View>
      <View style={styles.topview}>
        <FlatList
          data={route?.params?.data}
          renderItem={nearrender}
          showsVerticalScrollIndicator={false}
          numColumns={3}
        />
      </View>
    </View>
  );
};

export default Seepro;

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
    height: hp(36),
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
    marginTop: hp(1),
  },
  desg: {
    fontSize: 12,
    color: Colors.main,
    fontFamily: fonts.regular,
    backgroundColor: "red",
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
