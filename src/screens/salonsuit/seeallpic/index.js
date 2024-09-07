import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { useSelector } from "react-redux";

const Seeallpic = ({ navigation }) => {
  const userType = useSelector((state) => state?.user?.cat);

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Portfolio</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={[styles.header, { marginTop: hp(0), marginBottom: hp(5) }]}>
        <Image source={images.tt} style={styles.tt} resizeMode="contain" />
        <Image source={images.tt} style={styles.tt} resizeMode="contain" />
        <Image source={images.tt} style={styles.tt} resizeMode="contain" />
      </View>
    </View>
  );
};

export default Seeallpic;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingBottom: hp("3%"),
  },
  tt: {
    width: wp(28),
    height: hp(15),
  },
  headerTitle: {
    textAlign: "center",
    color: Colors.black,
    fontFamily: fonts.medium,
    fontSize: 18,
  },
  description: {
    fontSize: 16,
    color: Colors.black,
    textAlign: "center",
    marginVertical: hp("4.5%"),
    paddingHorizontal: wp("7%"),
    fontFamily: fonts.semibold,
  },
});
