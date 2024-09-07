import React, { useState, useRef } from "react";
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
  StatusBar,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Colors, { images, fonts } from "../../../constant";
import { useSelector } from "react-redux";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
const Forgotsecond = ({ navigation }) => {
  const userType = useSelector((state) => state?.user?.cat);

  const [otp1, setOtp1] = useState("");
  const [otp2, setOtp2] = useState("");
  const [otp3, setOtp3] = useState("");
  const [otp4, setOtp4] = useState("");

  const ref_input1 = useRef();
  const ref_input2 = useRef();
  const ref_input3 = useRef();
  const ref_input4 = useRef();

  const handleInput = (text, index) => {
    // navigation.navigate("setNewPassword"); // Replace "NextScreen" with your target screen

    switch (index) {
      case 1:
        setOtp1(text);
        text && ref_input2.current.focus();
        break;
      case 2:
        setOtp2(text);
        text ? ref_input3.current.focus() : ref_input1.current.focus();
        break;
      case 3:
        setOtp3(text);
        text ? ref_input4.current.focus() : ref_input2.current.focus();
        break;
      case 4:
        setOtp4(text);
        if (!text) {
          ref_input3.current.focus();
        } else if (otp1 && otp2 && otp3 && text) {
          Alert.alert("OTP Entered", `${otp1}${otp2}${otp3}${text}`);
          navigation.navigate("NextScreen");
        }
        break;
    }
  };
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <TouchableOpacity
        style={{ alignSelf: "flex-start" }}
        onPress={() => navigation.goBack()}
      >
        <Icon
          name="keyboard-arrow-left"
          size={30}
          color="black"
          style={styles.arrow}
        />
      </TouchableOpacity>
      <Text style={styles.titleText}>Verify OTP</Text>
      <Text style={styles.subtitleText}>
        Input the 4-digit code that has been emailed to you.
      </Text>

      <View style={styles.otpContainer}>
        <TextInput
          style={styles.otpInput}
          onChangeText={(text) => handleInput(text, 1)}
          value={otp1}
          keyboardType="numeric"
          maxLength={1}
          ref={ref_input1}
          autoFocus={true}
        />
        <TextInput
          style={styles.otpInput}
          onChangeText={(text) => handleInput(text, 2)}
          value={otp2}
          keyboardType="numeric"
          maxLength={1}
          ref={ref_input2}
        />
        <TextInput
          style={styles.otpInput}
          onChangeText={(text) => handleInput(text, 3)}
          value={otp3}
          keyboardType="numeric"
          maxLength={1}
          ref={ref_input3}
        />
        <TextInput
          style={styles.otpInput}
          onChangeText={(text) => handleInput(text, 4)}
          value={otp4}
          keyboardType="numeric"
          maxLength={1}
          ref={ref_input4}
        />
      </View>
      <View style={styles.containerResend}>
        <Text style={styles.baseText}>
          Not received code?{" "}
          <Text
            style={styles.coloredText}
            onPress={() => console.log("Resend code")}
          >
            Resend
          </Text>
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          navigation.navigate("forgotthird");
        }}
      >
        <Text style={styles.buttonText}>Verify</Text>
        <Icon name="navigate-next" size={25} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Forgotsecond;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    // justifyContent: 'center',
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),

    backgroundColor: "#FAF8F7",
  },
  baseText: {
    fontSize: 14,
    color: Colors.black,
    fontFamily: fonts.regular,
  },
  arrow: {
    marginRight: wp("1.5%"),
    alignSelf: "flex-start",
    paddingVertical: wp(1),
    marginBottom: hp(20),
  },
  coloredText: {
    color: Colors.main,
    fontFamily: fonts.semibold,
    fontSize: 14,
  },
  containerResend: {
    marginBottom: hp("6%"),
  },

  titleText: {
    fontSize: 24,
    fontFamily: fonts.semibold,
    color: Colors.black,
    textAlign: "center",
  },
  subtitleText: {
    fontSize: 16, // Responsive font size
    color: Colors.temp,
    textAlign: "center",
    marginBottom: hp("6%"),
    paddingHorizontal: wp("7%"),
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: wp("80%"),
    alignSelf: "center",
    marginBottom: hp("2.5%"),
  },
  otpInput: {
    width: wp("15%"),
    height: hp("7%"),
    borderWidth: 2,
    borderColor: "#ccc",
    backgroundColor: "white",
    textAlign: "center",
    fontSize: hp("2.5%"),
    borderRadius: 10,
    marginHorizontal: wp("2%"),
  },
  button: {
    flexDirection: "row",
    backgroundColor: "#AF9C80",
    width: wp("90%"),
    justifyContent: "center",
    alignItems: "center",
    height: hp(6),
    borderRadius: 25,
    marginTop: hp(4.2),
  },
  buttonText: {
    color: Colors.white,
    marginRight: wp("2%"),
    fontSize: 16,
    fontFamily: fonts.medium,
    letterSpacing: 1,
  },
});
