import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  StatusBar,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { useSelector } from "react-redux";
import Loader from "../../../component/loader";
import { ForgetPassEmailSendApi } from "../../../apis";
import Toast from "react-native-simple-toast";

export default function Forgotfirst({ navigation }) {
  const userType = useSelector((state) => state?.user?.cat);

  const [email, setEmail] = useState("");
  const [emailFocused, setEmailFocused] = useState(false);
  const [loding, setloding] = useState(false);
  const [error, setError] = useState("");

  const validateEmail = (email) => {
    let valid = /^\w+([\.-]?\w+)@\w+([\.-]?\w+)(\.\w{2,3})+$/.test(
      email.replace(/\s/g, "")
    );
    return valid;
  };

  const validApi = () => {
    setError("");
    setloding(true);
    let valid = /^\w+([\.-]?\w+)@\w+([\.-]?\w+)(\.\w{2,3})+$/.test(
      email.replace(/\s/g, "")
    );
    if (email == "" || !valid) {
      setloding(false);
      setError("Please enter a valid email address");
    } else {
      const data = {
        email: email,
      };
      ForgetPassEmailSendApi({ data })
        .then((res) => {
          setloding(false);

          if (res.status == 200) {
            Toast.show("Token has been sent successfully");
            navigation.navigate("forgotsecond", { email });
          }
        })
        .catch((error) => {
          setloding(false);
          console.log("_____error in Login Api______", error);
        });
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
      <View
        style={{
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <Text style={styles.titleText}>Forgot Password?</Text>
        <Text style={styles.subtitleText}>
          Share the email associated with your account.
        </Text>

        <View
          style={[
            styles.inputContainer,
            emailFocused ? styles.focusedContainer : null,
          ]}
        >
          <Icon
            name="email"
            size={20}
            color={emailFocused ? "#AF9C80" : "gray"}
            style={styles.iconStyle}
          />
          <TextInput
            style={styles.input}
            onChangeText={setEmail}
            value={email}
            placeholder="Email Address"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#888"
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
          />
          {email && validateEmail(email) && (
            <View style={styles.validIconContainer}>
              <Icon name="check" size={20} color={Colors.main} />
            </View>
          )}
        </View>

        <Text
          style={{
            fontSize: 12,
            fontFamilyL: fonts.regular,
            color: "red",
            textAlign: "center",
            marginTop: hp(8),
          }}
        >
          {error}
        </Text>
        <TouchableOpacity style={styles.button} onPress={() => validApi()}>
          <Text style={styles.buttonText}>Send OTP</Text>
        </TouchableOpacity>
      </View>
      <Loader status={loding} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS === "ios" ? hp(0) : hp(5),
    backgroundColor: "#FAF8F7",
  },
  titleText: {
    marginBottom: hp("1%"),
    fontSize: 24,
    fontFamily: fonts.semibold,
    color: Colors.black,
    textAlign: "center",
  },
  subtitleText: {
    fontSize: 16,
    color: Colors.temp,
    textAlign: "center",
    marginBottom: hp("5%"),
    paddingHorizontal: wp("5%"),
  },
  inputContainer: {
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    width: wp("90%"),
    marginBottom: hp("5%"),
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: wp("1%"),
    paddingHorizontal: wp(2),
    height: hp(6),
  },
  focusedContainer: {
    borderColor: "#AF9C80",
    borderWidth: 2,
  },
  iconStyle: {
    marginRight: wp("1.5%"),
  },
  arrow: {
    marginRight: wp("1.5%"),
    alignSelf: "flex-start",
    paddingVertical: wp(1),
    marginBottom: hp(20),
  },
  input: {
    flex: 1,
    fontSize: wp("4%"),
  },
  button: {
    flexDirection: "row",
    width: wp("90%"),
    height: hp(6),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.main,
    borderRadius: hp("2.5%"),
    marginTop: hp(2),
  },
  buttonText: {
    color: Colors.white,
    marginRight: wp("2%"),
    fontSize: 16,
    fontFamily: fonts.medium,
    letterSpacing: 1,
  },
  errorText: {
    color: "red",
    marginBottom: hp("2%"),
    textAlign: "center",
  },
});
