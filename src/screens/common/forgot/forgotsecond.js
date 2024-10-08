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
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import Toast from "react-native-simple-toast";
import Loader from "../../../component/loader";
import { AuthVerifyApi, ForgetPassEmailSendApi } from "../../../apis";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
const CELL_COUNT = 4;
const Forgotsecond = ({ navigation, route }) => {
  const email = route.params?.email;
  const [value, setValue] = useState("");
  const userType = useSelector((state) => state?.user?.cat);
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const [err, seterr] = useState("");
  const [loding, setloding] = useState(false);
  const validApi = () => {
    setloding(true);
    if (value == "") {
      seterr("Please enter 4-digit code");
      return;
    } else {
      const data = {
        email: email,
        code: value,
      };
      AuthVerifyApi({ data })
        .then((res) => {
          setloding(false);
          console.log(res);
          if (res.status == 200) {
            Toast.show("Verified successfully");
            navigation.navigate("forgotthird", { email, value });
          }
        })
        .catch((error) => {
          setloding(false);
          seterr(error?.message);
          console.log("_____error in Login Api______", error);
        });
    }
  };
  const ResendApi = () => {
    seterr("");
    setloding(true);
    const data = {
      email: email,
    };
    ForgetPassEmailSendApi({ data })
      .then((res) => {
        setloding(false);
        if (res.status == 200) {
          Toast.show("Token has been resend");
        }
      })
      .catch((error) => {
        setloding(false);
        console.log("_____error in Login Api______", error);
      });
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
      <SafeAreaView style={{ marginVertical: hp(2) }}>
        <CodeField
          ref={ref}
          {...props}
          value={value}
          onChangeText={setValue}
          cellCount={CELL_COUNT}
          rootStyle={styles.codeFieldRoot}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={({ index, symbol, isFocused }) => (
            <Text
              key={index}
              style={[styles.cell, isFocused && styles.focusCell]}
              onLayout={getCellOnLayoutHandler(index)}
            >
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          )}
        />
      </SafeAreaView>
      <View style={styles.containerResend}>
        <Text style={styles.baseText}>
          Not received code?{" "}
          <Text style={styles.coloredText} onPress={() => ResendApi()}>
            Resend
          </Text>
        </Text>
      </View>
      <Text
        style={{
          fontSize: 12,
          fontFamilyL: fonts.regular,
          color: "red",
          textAlign: "center",
          marginTop: hp(2),
        }}
      >
        {err}
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          validApi();
        }}
      >
        <Text style={styles.buttonText}>Verify</Text>
        <Icon name="navigate-next" size={25} color="white" />
      </TouchableOpacity>
      <Loader status={loding} />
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
    marginBottom: hp("2%"),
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
    marginTop: hp(2),
  },
  buttonText: {
    color: Colors.white,
    marginRight: wp("2%"),
    fontSize: 16,
    fontFamily: fonts.medium,
    letterSpacing: 1,
  },
  codeFieldRoot: {},
  cell: {
    width: wp(15),
    height: 60,
    lineHeight: 38,
    fontSize: 20,
    fontFamily: fonts.semibold,
    color: Colors.black,
    borderWidth: 1,
    borderColor: "rgba(1, 4, 45, 0.1)",
    textAlign: "center",
    borderRadius: wp(2),
    marginRight: wp(4),
    textAlignVertical: "center",
  },
  focusCell: {
    borderWidth: 2,
    borderColor: Colors.inputback,
  },
});
