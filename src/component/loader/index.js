import { ActivityIndicator, Modal, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import Colors, { images, fonts } from "../../constant";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
const Loader = ({ status }) => {
  return (
    // <Modal animationType="fade" transparent={true} visible={status}>
    //   <View
    //     style={{
    //       flex: 1,
    //       backgroundColor: "rgba(255,255,255,0.4)",
    //       alignItems: "center",
    //       justifyContent: "center",
    //     }}
    //   >
    //     <ActivityIndicator size="large" color={Colors.main} />
    //   </View>
    // </Modal>
    <View
      style={{
        position: "absolute",
        alignSelf: "center",
        top: hp(42),
        display: status ? "flex" : "none",
      }}
    >
      <View
        style={{
          flex: 1,
          backgroundColor: "rgba(255,255,255,0.4)",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator size="large" color={Colors.main} />
      </View>
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  horizontal: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10,
  },
});
