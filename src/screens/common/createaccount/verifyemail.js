import {
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  Text,
  View,
  ScrollView,
  Platform,
  StatusBar,
} from "react-native";
import React, { useState } from "react";
import Colors, { images, fonts } from "../../../constant";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Button from "../../../component/button";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";
import Icon from "react-native-vector-icons/MaterialIcons";
import Toast from "react-native-simple-toast";
import Loader from "../../../component/loader";
import { AuthVerifyApi, SignupApi, VerifyOtpNext } from "../../../apis";
import { useDispatch, useSelector } from "react-redux";
import { userAction } from "../../../component/redux/userdata";

const CELL_COUNT = 4;
const Verifyemail = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const datacoming = route?.params?.dataforsend;
  const email = route.params?.mail;
  const userId = route.params?.id;
  const temptoken = route.params?.tken;
  const [value, setValue] = useState("");
  const ref = useBlurOnFulfill({ value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });
  const [err, seterr] = useState("");
  const [loding, setloding] = useState(false);
  // console.log(datacoming);
  const validApi = () => {
    setloding(true);
    if (value == "") {
      seterr("Please enter 4-digit code");
      return;
    } else {
      const data = {
        email: datacoming?.email,
        otp: value,
      };
      console.log(data);
      VerifyOtpNext({ data })
        .then((res) => {
          console.log(res);
          signUp();
        })
        .catch((error) => {
          setloding(false);
          console.log("******", error);
          seterr(error?.message);
        });
    }
  };
  const signUp = () => {
    const data = datacoming;
    SignupApi({ data })
      .then((res) => {
        console.log("###3", res);
        const data = res?.data;
        setloding(false);
        dispatch(userAction.tempauth(data?.token));
        dispatch(userAction.tempuserid(data?.userId));
        navigation.navigate("completeprofile");
      })
      .catch((error) => {
        setloding(false);
        console.log("_____error in Login Api______", error);
        seterr(error?.message);
      });
  };
  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Email Verification</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView>
        <Text style={styles.txt}>
          A 4-digit code has been sent to{"\n"}your email.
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
        <Text
          style={{
            fontSize: 12,
            fontFamilyL: fonts.regular,
            color: "red",
            textAlign: "center",
            marginTop: hp(35),
          }}
        >
          {err}
        </Text>
        <Button text="Submit" top="2" btom="2" mov={validApi} />
      </ScrollView>
      <Loader status={loding} />
    </View>
  );
};

export default Verifyemail;

const styles = StyleSheet.create({
  root: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS === "ios" ? hp(0) : hp(5),
  },

  img: {
    width: wp(8),
    height: wp(8),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: hp(15),
  },
  headerTitle: {
    textAlign: "center",
    color: Colors.black,
    fontFamily: fonts.medium,
    fontSize: 18,
  },
  title: {
    fontSize: 20,
    fontFamily: fonts.semibold,
    color: Colors.black,
    textAlign: "center",
    marginTop: hp(10),
  },
  container: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  txt: {
    textAlign: "center",
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: Colors.black,
  },
  txt1: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: Colors.black,
  },
  codeFieldRoot: {},
  cell: {
    width: wp(15),
    height: 60,
    lineHeight: Platform.OS == "ios" ? 55 : 30,
    fontSize: 20,
    fontFamily: fonts.semibold,
    color: Colors.black,
    borderWidth: 1,
    borderColor: "rgba(1, 4, 45, 0.1)",
    textAlign: "center",
    borderRadius: wp(2),
    marginRight: wp(2),
    textAlignVertical: "center",
    marginTop: hp(6),
    alignItems: "center",
  },
  focusCell: {
    borderWidth: 2,
    borderColor: Colors.inputback,
  },
});
