import React, { useState, useContext } from "react";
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
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { useSelector } from "react-redux";
import { ChangePasswordApi } from "../../../apis";
import Loader from "../../../component/loader";
import Toast from "react-native-simple-toast";
const Changepass = ({ navigation }) => {
  const [password, setPassword] = useState("");
  const [old, setold] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const token = useSelector((state) => state?.user?.auth);
  const [err, seterr] = useState("");
  const [loding, setloding] = useState(false);

  const validApi = () => {
    setloding(true);
    if (!password || !confirmPassword || !old) {
      setloding(false);
      seterr("All fields are required");
    } else {
      const data = {
        oldPassword: old,
        newPassword: password,
      };
      ChangePasswordApi({ token, data })
        .then((res) => {
          // console.log(res);
          setloding(false);
          if (res.status == 200) {
            Toast.show(res.data.message);
          }
        })
        .catch((error) => {
          setloding(false);
          // console.log(error);

          seterr(error);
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
      <ScrollView>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Change Password</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={styles.inputContain}>
          <View
            style={[
              styles.inputContainer,
              // passwordVisible ? styles.focusedInput : null,
            ]}
          >
            <Icon name="lock" size={20} color="gray" style={styles.iconStyle} />
            <TextInput
              style={styles.input}
              onChangeText={(txt) => setold(txt)}
              value={old}
              placeholder="Old Password"
              secureTextEntry={!passwordVisible}
              placeholderTextColor="#888"
              // onFocus={() => setPasswordVisible(true)}
              // onBlur={() => setPasswordVisible(false)}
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
              // passwordVisible ? styles.focusedInput : null,
            ]}
          >
            <Icon name="lock" size={20} color="gray" style={styles.iconStyle} />
            <TextInput
              style={styles.input}
              onChangeText={(txt) => setPassword(txt)}
              value={password}
              placeholder="New Password"
              secureTextEntry={!passwordVisible}
              placeholderTextColor="#888"
              // onFocus={() => setPasswordVisible(true)}
              // onBlur={() => setPasswordVisible(false)}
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
              // passwordVisible ? styles.focusedInput : null,
            ]}
          >
            <Icon name="lock" size={20} color="gray" style={styles.iconStyle} />
            <TextInput
              style={styles.input}
              onChangeText={(txt) => setConfirmPassword(txt)}
              value={confirmPassword}
              placeholder="Confirm New Password"
              secureTextEntry={!passwordVisible}
              placeholderTextColor="#888"
              // onFocus={() => setPasswordVisible(true)}
              // onBlur={() => setPasswordVisible(false)}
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

        <TouchableOpacity style={styles.button} onPress={() => validApi()}>
          <Text style={styles.buttonText}>Continue</Text>
          <Icon name="navigate-next" size={20} color="white" />
        </TouchableOpacity>
      </ScrollView>
      <Loader status={loding} />
    </View>
  );
};

export default Changepass;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),

    backgroundColor: "#FAF8F7",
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
    marginTop: hp(10),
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
    marginTop: hp("3%"),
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
