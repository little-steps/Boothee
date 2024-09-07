import {
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Text,
  View,
  FlatList,
  Image,
  Platform,
} from "react-native";
import React from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { useSelector } from "react-redux";

const Request = ({ navigation }) => {
  const userType = useSelector((state) => state?.user?.cat);

  const renderItem = () => (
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
      <TouchableOpacity style={styles.main}>
        <Image source={images.man} resizeMode="cover" style={styles.img} />
        <View style={styles.sub}>
          <Text style={styles.txt}>Isabella Martinez</Text>
          <Text style={styles.txt1}>Yes, we can take that offer!</Text>
        </View>
      </TouchableOpacity>
      <View style={styles.time}>
        <Text style={styles.timetxt}>Today, 8:20 am</Text>
      </View>
    </View>
  );
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back-ios" size={20} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Message Requests</Text>
        <View style={{ width: 24 }} />
      </View>
      <View style={styles.flatview}>
        <FlatList
          data={[1, 2]}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

export default Request;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FAF8F7",
    flex: 1,

    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
  },
  flatview: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingBottom: hp("2%"),
  },
  headerTitle: {
    textAlign: "center",
    color: Colors.black,
    fontFamily: fonts.medium,
    fontSize: 18,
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
});
