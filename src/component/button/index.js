import { StyleSheet, Text, TouchableOpacity } from "react-native";
import React from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Color, { fonts } from "../../constant";

const index = ({
  text,
  hig = "6",
  bor = "10",
  mov,
  wid = "90%",
  top = "0",
  btom = "0",
  ft = 16,
}) => {
  return (
    <TouchableOpacity
      style={[
        styles.box,
        {
          borderRadius: wp(bor),
          width: wp(wid),
          marginTop: hp(top),
          marginBottom: hp(btom),
          backgroundColor: Color.main,
          borderColor: Color.main,
          height: hp(hig),
        },
      ]}
      onPress={mov}
    >
      <Text
        style={[
          styles.boxText,
          {
            color: Color.white,
            fontSize: ft,
          },
        ]}
      >
        {text}
      </Text>
    </TouchableOpacity>
  );
};

export default index;

const styles = StyleSheet.create({
  box: {
    borderWidth: 1,

    alignItems: "center",
    justifyContent: "center",
  },
  boxText: {
    fontFamily: fonts.medium,

    letterSpacing: 1,
  },
});
