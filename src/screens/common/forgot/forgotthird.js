import React, { useState } from "react";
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
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { useSelector } from "react-redux";
import Toast from "react-native-simple-toast";
import Loader from "../../../component/loader";
import { ForgetResetPasswordSendApi } from "../../../apis";
const Forgotthird = ({ navigation, route }) => {
  const userType = useSelector((state) => state?.user?.cat);
  const mail = route.params?.email;
  const code = route.params?.value;
  const [err, seterr] = useState("");
  const [loding, setloding] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);

  const checkPasswords = () => {
    setloding(true);

    if (password === confirmPassword) {
      const data = {
        email: mail,
        code,
        password: password,
      };
      ForgetResetPasswordSendApi({ data })
        .then((res) => {
          // console.log(res);
          if (res.status == 200) {
            Toast.show("Password Changed successfully");
            navigation.navigate("signin");
          }
        })
        .catch((error) => {
          setloding(false);
          seterr(error?.message);
          console.log("_____error in Login Api______", error);
        });
    } else {
      seterr("Password & Confirm Password do not match.");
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

      <Text style={styles.titleText}>New Password</Text>
      <Text style={styles.subtitleText}>
        The new password should not match any previous password.
      </Text>
      <View style={styles.inputContain}>
        <View
          style={[
            styles.inputContainer,
            passwordVisible ? styles.focusedInput : null,
          ]}
        >
          <Icon name="lock" size={20} color="gray" style={styles.iconStyle} />
          <TextInput
            style={styles.input}
            onChangeText={setPassword}
            value={password}
            placeholder="Password"
            secureTextEntry={!passwordVisible}
            placeholderTextColor="#888"
            onFocus={() => setPasswordVisible(true)}
            onBlur={() => setPasswordVisible(false)}
          />

          <TouchableOpacity
            onPress={() => setPasswordVisible(!passwordVisible)}
          >
            <Icon
              name={passwordVisible ? "visibility-off" : "visibility"}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.inputContainer,
            passwordVisible ? styles.focusedInput : null,
          ]}
        >
          <Icon name="lock" size={20} color="gray" style={styles.iconStyle} />
          <TextInput
            style={styles.input}
            onChangeText={setConfirmPassword}
            value={confirmPassword}
            placeholder="Confirm Password"
            secureTextEntry={!passwordVisible}
            placeholderTextColor="#888"
            onFocus={() => setPasswordVisible(true)}
            onBlur={() => setPasswordVisible(false)}
          />

          <TouchableOpacity
            onPress={() => setPasswordVisible(!passwordVisible)}
          >
            <Icon
              name={passwordVisible ? "visibility-off" : "visibility"}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
        </View>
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

      <TouchableOpacity style={styles.button} onPress={() => checkPasswords()}>
        <Text style={styles.buttonText}>Continue</Text>
        <Icon name="navigate-next" size={20} color="white" />
      </TouchableOpacity>
      <Loader status={loding} />
    </View>
  );
};

export default Forgotthird;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),

    backgroundColor: "#FAF8F7",
  },

  titleText: {
    fontSize: 24,
    fontFamily: fonts.semibold,
    color: Colors.black,
  },
  subtitleText: {
    fontSize: 16,
    color: Colors.temp,
    textAlign: "center",
    marginBottom: hp("3.5%"),
    paddingHorizontal: wp("7%"),
  },
  inputContain: {
    marginBottom: hp("6%"),
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: wp("90%"),
    marginBottom: hp("2%"),
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: wp(3),
    backgroundColor: "white",
    paddingHorizontal: wp(2),
    height: hp(6),
  },
  focusedInput: {
    borderColor: "#AF9C80",
    borderWidth: 2,
  },
  iconStyle: {
    marginRight: wp("3%"),
  },
  input: {
    backgroundColor: "white",
    flex: 1,
    fontSize: hp("2%"),
  },
  button: {
    flexDirection: "row",
    backgroundColor: "#AF9C80",
    width: wp("90%"),
    justifyContent: "center",
    alignItems: "center",
    height: hp(6),
    borderRadius: wp("6%"),
    marginTop: hp("2%"),
  },
  buttonText: {
    color: Colors.white,
    marginRight: wp("2%"),
    fontSize: 16,
    fontFamily: fonts.medium,
    letterSpacing: 1,
  },
  arrow: {
    marginRight: wp("1.5%"),
    alignSelf: "flex-start",
    paddingVertical: wp(1),
    marginBottom: hp(20),
  },
});
