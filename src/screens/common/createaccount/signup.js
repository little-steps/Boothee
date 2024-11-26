import React, { useEffect, useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  StatusBar,
  ScrollView,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import { userAction } from "../../../component/redux/userdata";
import { useDispatch, useSelector } from "react-redux";
import {
  statusCodes,
  GoogleSignin,
} from "@react-native-google-signin/google-signin";
import Toast from "react-native-simple-toast";
import { SignupApi } from "../../../apis";
import Loader from "../../../component/loader";
import auth from "@react-native-firebase/auth";
import {
  appleAuth,
  AppleAuthRequestScope,
  AppleAuthRequestOperation,
} from "@invertase/react-native-apple-authentication";
const Signup = ({ navigation }) => {
  const dispatch = useDispatch();
  const userType = useSelector((state) => state?.user?.cat);
  const [mail, setmail] = useState("");
  const [pass, setpass] = useState("");
  const [confirmpass, setconfirmpass] = useState("");
  const [name, setname] = useState("");
  const [err, seterr] = useState("");
  const [loding, setloding] = useState(false);
  const [showpass, setshowpass] = useState(false);
  const [showcon, setshowcon] = useState(false);
  const [soc, setsoc] = useState(false);
  const validApi = () => {
    const roleId = userType == "professional" ? 1 : userType == "salon" ? 2 : 3;
    let valid = /^\w+([\.-]?\w+)@\w+([\.-]?\w+)(\.\w{2,3})+$/.test(
      mail.replace(/\s/g, "")
    );
    seterr("");
    setloding(true);
    if (!name || !mail || !pass || !confirmpass) {
      setloding(false);
      seterr("All fields are required");
    } else if (!valid) {
      setloding(false);
      seterr("Please enter valid email address");
    } else if (confirmpass !== pass) {
      setloding(false);
      seterr("Password and Confirm Password do not match");
    } else {
      const data = {
        fullName: name,
        email: mail,
        password: pass,
        roleId,
      };
      SignupApi({ data })
        .then((res) => {
          setloding(false);

          console.log("res ofsignupapi", res);
          const cd = res?.data?.verificationCode;
          if (res.status === 201) {
            dispatch(userAction.tempauth(res.data.token));
            const id = res.data.userId;
            Toast.show("User Created successfully");
            navigation.navigate("verifyemail", { mail, id, cd });
          }
        })
        .catch((error) => {
          Toast.show(error?.message);
          setloding(false);
        });
    }
  };
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      GoogleSignin.configure({
        webClientId:
          "866887222390-esdq9mcs595ntdhocgrsd5s3dj923s9v.apps.googleusercontent.com",
        offlineAccess: true,
      });
    });
    return unsubscribe;
  }, []);

  const googleSignIn = async () => {
    // await GoogleSignin.signOut(); // Sign out from Google
    // await auth().signOut();
    // return;
    try {
      await GoogleSignin.hasPlayServices();
      const datarec = await GoogleSignin.signIn();
      const idToken = datarec.data.idToken;
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      const user = await auth().signInWithCredential(googleCredential);
      setsoc(true);
      setmail(user?.user?.email);
      setpass(user?.user?.uid);
      setconfirmpass(user?.user?.uid);
      Toast.show(
        "Please Enter ",
        userType === "professional"
          ? "Full Name"
          : userType === "private"
          ? "Private Suite Name"
          : " Salon Name"
      );
    } catch (error) {
      console.error("Error during Google Sign-In:", error);
    }
  };

  const handleAppleSignIn = async () => {
    try {
      const appleAuthRequestResponse = await appleAuth.performRequest({
        requestedOperation: appleAuth.Operation.LOGIN,
        requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
      });
      const credentialState = await appleAuth.getCredentialStateForUser(
        appleAuthRequestResponse.user
      );
      if (credentialState === appleAuth.State.AUTHORIZED) {
        const tokens = appleAuthRequestResponse;
        if (tokens.email == null) {
          Alert.alert("Sign in Failed");
          return;
        } else {
          setsoc(true);
          setmail(tokens?.email);
          setpass(tokens?.user);
          setconfirmpass(tokens?.user);
          Toast.show(
            "Please Enter ",
            userType === "professional"
              ? "Full Name"
              : userType === "private"
              ? "Private Suite Name"
              : " Salon Name"
          );
        }
      }
    } catch (error) {
      console.error("Apple Sign-In Error:", error);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.titleText}>Create Account</Text>
        <Text style={styles.subtitleText}>
          Fill your information below or register with your social account
        </Text>

        <View style={styles.inputContainer}>
          <Icon name="store" size={20} color="gray" style={styles.iconStyle} />
          <TextInput
            style={styles.input}
            onChangeText={(txt) => setname(txt)}
            value={name}
            placeholder={`${
              userType === "professional"
                ? "Full Name"
                : userType === "private"
                ? "Private Suite Name"
                : " Salon Name"
            }`}
            autoCapitalize="words"
            placeholderTextColor="#888"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="email" size={20} color="gray" style={styles.iconStyle} />
          <TextInput
            style={styles.input}
            onChangeText={(txt) => setmail(txt)}
            value={mail}
            placeholder="Email Address"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#888"
            editable={soc ? false : true}
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="lock" size={20} color="gray" style={styles.iconStyle} />
          <TextInput
            style={styles.input}
            onChangeText={setpass}
            value={pass}
            placeholder="Password"
            secureTextEntry={!showpass}
            placeholderTextColor="#888"
            editable={soc ? false : true}
          />
          <TouchableOpacity
            onPress={() => setshowpass(!showpass)}
            disabled={soc ? false : true}
          >
            <Icon
              name={!showpass ? "visibility-off" : "visibility"}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Icon name="lock" size={20} color="gray" style={styles.iconStyle} />
          <TextInput
            style={styles.input}
            onChangeText={(txt) => setconfirmpass(txt)}
            value={confirmpass}
            placeholder="Confirm Password"
            secureTextEntry={!showcon}
            placeholderTextColor="#888"
            editable={soc ? false : true}
          />
          <TouchableOpacity
            onPress={() => setshowcon(!showcon)}
            disabled={soc ? false : true}
          >
            <Icon
              name={!showcon ? "visibility-off" : "visibility"}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.switchContainer}
          onPress={() => navigation.navigate("privacy")}
        >
          <Text style={styles.label}>
            I agree with the{" "}
            <Text style={styles.linkText}> Terms & Conditions</Text>
          </Text>
        </TouchableOpacity>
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
        <Button text="Sign Up" top="1" mov={validApi} />

        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.socialLoginText}>Or sign up with</Text>
          <View style={styles.divider} />
        </View>
        <View style={styles.otherlogin}>
          <TouchableOpacity onPress={() => googleSignIn()}>
            <Image
              source={images.google}
              resizeMode="contain"
              style={styles.icn}
            />
          </TouchableOpacity>
          {/* <TouchableOpacity>
            <Image
              source={images.facebook}
              resizeMode="contain"
              style={styles.icn}
            />
          </TouchableOpacity> */}
          {Platform.OS == "ios" ? (
            <TouchableOpacity onPress={() => handleAppleSignIn()}>
              <Image
                source={images.apple}
                resizeMode="contain"
                style={styles.icn}
              />
            </TouchableOpacity>
          ) : null}
        </View>
        <View style={styles.signInTextContainer}>
          <Text style={styles.signInPrompt}>Already have an account? </Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate("signin");
            }}
          >
            <Text style={styles.signInLink}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <Loader status={loding} />
    </View>
  );
};

export default Signup;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    alignItems: "center",
    paddingHorizontal: wp("5%"),
    paddingTop: hp(5),
    justifyContent: "center",
  },

  titleText: {
    fontSize: 24,
    fontFamily: fonts.semibold,
    color: Colors.black,
    textAlign: "center",
  },
  subtitleText: {
    fontSize: 16,
    color: Colors.temp,
    textAlign: "center",
    marginBottom: hp("3.5%"),
    paddingHorizontal: wp("7%"),
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    width: wp("90%"),
    marginBottom: hp("2%"),
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: wp(3),
    paddingHorizontal: wp(2),
    height: hp(6),
  },
  iconStyle: {
    marginRight: wp("3%"),
  },
  input: {
    flex: 1,
    fontSize: wp("4%"),
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: wp("90%"),
    marginTop: hp("2.5%"),
  },
  socialLoginText: {
    marginHorizontal: wp("2.5%"),
    color: Colors.temp,
    fontSize: 12,
    fontFamily: fonts.regular,
  },
  divider: {
    flex: 1,
    height: 0.5,
    backgroundColor: Colors.temp,
  },
  switchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp("-1%"),
    marginBottom: hp("3%"),
    marginLeft: wp(1),
  },
  label: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: Colors.black,
  },
  linkText: {
    textDecorationLine: "underline",
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: Colors.main,
  },
  signInTextContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: hp("1%"),
    marginBottom: hp("2%"),
  },
  signInPrompt: {
    fontSize: 14,
    color: Colors.temp,
    fontFamily: fonts.regular,
  },
  signInLink: {
    fontSize: wp("4%"),
    color: "#AF9C80",
    textDecorationLine: "underline",
  },

  otherlogin: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: hp(4),
  },
  lasttxt: {
    fontSize: 14,
    color: "#6A6A6A",
    textAlign: "center",
    fontWeight: "400",
  },
  lasttxt2: {
    fontSize: 14,
    color: "#AF9C80",
    textAlign: "center",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
  icn: {
    width: wp(13),
    height: wp(13),
    marginRight: wp(3),
  },
});
