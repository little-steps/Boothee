import {
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Image,
  Text,
  View,
  StatusBar,
} from "react-native";
import React, { useEffect, useState } from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import { useDispatch } from "react-redux";
import { userAction } from "../../../component/redux/userdata";

const Second = ({ navigation }) => {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <Image source={images.olio} resizeMode="contain" style={styles.img} />

      <Text style={styles.title}>Elevate Your Salon Journey</Text>
      <Text style={styles.txt}>
        Streamline Your Salon Search or Space Rental Process in Just a Few
        Clicks
      </Text>
      <Button
        text="Next"
        top="5"
        btom="4"
        wid="45"
        mov={() => {
          dispatch(userAction.onboarding(true)),
            navigation.navigate("category");
        }}
      />
    </View>
  );
};

export default Second;

const styles = StyleSheet.create({
  img: {
    width: wp(100),
    height: hp(25),
    marginBottom: hp(6),
  },
  container: {
    flex: 1,
    backgroundColor: "#FAF8F7",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: wp("5%"),
  },

  title: {
    color: "black",
    fontFamily: fonts.semibold,
    fontSize: 25,
    textAlign: "center",
    marginBottom: hp(1),
  },
  txt: {
    color: "#7F7F7F",
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: wp(10),
    marginBottom: hp(15),
  },
});
