import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import PhoneNumberInput from "react-native-phone-number-input"; // Uncomment if needed
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { useSelector, useDispatch } from "react-redux";
import { userAction } from "../../../component/redux/userdata";
import Toast from "react-native-simple-toast";
import SplashScreen from "react-native-splash-screen";

const Completeprofile = ({ navigation, route }) => {
  const tempid = useSelector((state) => state?.user?.userid);
  useEffect(() => {
    SplashScreen.hide();
  }, []);
  const userId = route.params?.userId;
  const userData = useSelector((state) => state?.user?.userdata);
  const phoneInputRef = useRef(null);
  const dispatch = useDispatch();
  const userType = useSelector((state) => state?.user?.cat);
  const updates = useSelector((state) => state?.user?.updates);
  const [phoneNumber, setPhoneNumberState] = useState(
    Object.keys(userData)?.length === 0 ||
      userData?.userInformation?.phoneNumber == "00"
      ? ""
      : userData?.userInformation?.phoneNumber
  );
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (phoneInputRef.current) {
      setReady(true);
    }
  }, []);
  const [code, setcode] = useState("+1");
  const [codelet, setcodelet] = useState("ZA");

  const [err, seterr] = useState("");
  // const validApi = () => {
  //   if (code == "") {
  //     seterr("Please select country code");
  //   } else if (phoneNumber == "") {
  //     seterr("Please enter you phone number");
  //   } else {
  //     const routingData = updates
  //       ? {
  //           phoneCountryCode: code,
  //           phoneNumber: phoneNumber,
  //         }
  //       : {
  //           userId: userId ? userId : tempid,
  //           phoneCountryCode: code,
  //           phoneNumber: phoneNumber,
  //         };

  //     navigation.navigate("step2", { routingData });
  //   }
  // };
  const validApi = () => {
    let finalCode = code || "US";
    let finalPhone = phoneNumber || "00";
    const routingData = updates
      ? {
          phoneCountryCode: finalCode,
          phoneNumber: finalPhone,
        }
      : {
          userId: userId ? userId : tempid,
          phoneCountryCode: finalCode,
          phoneNumber: finalPhone,
        };
    navigation.navigate("step2", { routingData });
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() =>
            updates == true
              ? dispatch(userAction.updating(false))
              : navigation.goBack()
          }
        >
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Complete Profile</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView>
        <View style={styles.barview}>
          <View
            style={[
              styles.subbar,
              {
                width:
                  userType == "professional"
                    ? wp((1 / 7) * 70)
                    : wp((1 / 8) * 70),
              },
            ]}
          />
        </View>
        <Text
          style={{
            textAlign: "right",
            marginRight: wp(10),
            marginBottom: hp(3),
            marginTop: hp(0.5),
            fontFamily: fonts.semibold,
          }}
        >
          {userType == "private" ? "(1/8)" : "(1/7)"}
        </Text>

        <Text style={styles.description}>
          Phone number (optional){"\n"}Enables calls from your matches.
        </Text>
        <Text
          style={{
            fontSize: 12,
            fontFamily: fonts.regular,
            textAlign: "center",
            color: Colors.temp,
            marginBottom: hp(2),
            paddingHorizontal: wp(8),
          }}
        >
          Visible only in private chats, never on your public profile.
        </Text>
        <View style={styles.inputContainer}>
          <PhoneNumberInput
            ref={phoneInputRef}
            value={phoneNumber}
            onChangeText={(text) => {
              setPhoneNumberState(text);
            }}
            onChangeFormattedText={() => {
              if (!ready) return; // skip until ready
              const code = phoneInputRef.current?.getCallingCode();
              if (code) setcode(`+${code}`);
            }}
            defaultCode="US"
            layout="first"
            withShadow
            containerStyle={{
              backgroundColor: Colors.white,
              height: hp(6),
              width: wp(90),
              elevation: 2,
              // borderWidth: 1,
              // borderColor: Colors.inputback,
              borderRadius: wp(2),
              marginTop: hp(2),
            }}
            textContainerStyle={{
              backgroundColor: Colors.white,
              height: hp(6),
              justifyContent: "center",
              elevation: 0,
              width: wp(90),
              borderRadius: wp(2),
            }}
            textInputStyle={{
              color: "black",
              fontSize: 14,
              fontFamily: fonts.regular,
              height: hp(6),
              width: wp(50),
              top: 2,
              letterSpacing: 1,
            }}
            codeTextStyle={{
              color: "black",
              fontSize: 12,
            }}
          />
        </View>
        <Text
          style={{
            fontSize: 12,
            fontFamilyL: fonts.regular,
            color: "red",
            textAlign: "center",
            marginTop: hp("48"),
          }}
        >
          {err}
        </Text>
        <TouchableOpacity style={styles.button} onPress={validApi}>
          <Text style={styles.buttonText}>Continue</Text>
          <Icon name="navigate-next" size={20} color="white" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default Completeprofile;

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
    paddingBottom: hp("2%"),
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
    marginTop: hp("2.5%"),
    paddingHorizontal: wp("7%"),
    fontFamily: fonts.semibold,
  },
  inputContainer: {
    justifyContent: "center",
    paddingHorizontal: wp("2%"),
    marginTop: hp("2%"),
    height: hp(6),
    alignSelf: "center",
  },
  button: {
    flexDirection: "row",
    width: wp("90%"),
    height: hp(6),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.main,
    borderRadius: hp("10"),
    marginTop: hp("2"),
  },
  buttonText: {
    color: Colors.white,
    marginRight: wp("2%"),
    fontSize: 16,
    fontFamily: fonts.medium,
    letterSpacing: 1,
  },
  containerSkip: {
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: hp("2%"),
  },
  skipText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: Colors.black,
    marginTop: hp(1),
  },
  icn: {
    width: wp(60),
    marginBottom: hp(3),
    alignSelf: "center",
  },
  barview: {
    width: wp(70),
    height: hp(0.8),
    borderRadius: wp(2),
    backgroundColor: "#c7b9a3",
    alignSelf: "center",
    overflow: "hidden",
  },
  subbar: {
    width: wp(15),
    height: hp(0.8),
    borderRadius: wp(2),
    backgroundColor: "#5d503c",
    overflow: "hidden",
  },
});
