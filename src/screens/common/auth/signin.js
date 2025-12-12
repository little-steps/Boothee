import React, { useEffect, useState } from "react";
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
  StatusBar,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Icon from "react-native-vector-icons/MaterialIcons";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import { useDispatch, useSelector } from "react-redux";
import { userAction } from "../../../component/redux/userdata";
import Toast from "react-native-simple-toast";
import { GetUserDetailsApi, LoginApi, SignupApi } from "../../../apis";
import Loader from "../../../component/loader";
import auth from "@react-native-firebase/auth";
import {
  statusCodes,
  GoogleSignin,
} from "@react-native-google-signin/google-signin";
import {
  appleAuth,
  AppleAuthRequestScope,
  AppleAuthRequestOperation,
} from "@invertase/react-native-apple-authentication";

const Signin = ({ navigation }) => {
  const dispatch = useDispatch();
  const userType = useSelector((state) => state?.user?.cat);
  const appleDataUser = useSelector((state) => state?.user?.appledata);
  const [mail, setmail] = useState("");
  const [pass, setpass] = useState("");
  const [err, seterr] = useState("");
  const [loding, setloding] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [methoduse, setmethoduse] = useState("email");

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
  const validApi = () => {
    let valid = /^\w+([\.-]?\w+)@\w+([\.-]?\w+)(\.\w{2,3})+$/.test(
      mail.replace(/\s/g, "")
    );
    seterr("");
    setloding(true);
    if (!mail || !pass) {
      setloding(false);
      seterr("All fields are required");
    } else if (!valid) {
      setloding(false);
      seterr("Please enter valid email address");
    } else {
      const data = {
        email: mail,
        password: pass,
        registrationMethod: methoduse,
      };
      LoginApi({ data })
        .then((res) => {
          if (res.status === 200) {
            const dataget = res?.data?.role;
            if (dataget == "Professional") {
              dispatch(userAction.catagory("professional"));
            } else if (dataget == "Salon") {
              dispatch(userAction.catagory("salon"));
            } else {
              dispatch(userAction.catagory("private"));
            }
            getuser(res.data.token);
          }
        })
        .catch((error) => {
          console.log(error);
          setloding(false);
          seterr(error?.message);
        });
    }
  };

  const getuser = async (token) => {
    GetUserDetailsApi({ token })
      .then((res) => {
        setloding(false);
        dispatch(userAction.userauth(token));
        dispatch(userAction.userdata(res.data));
        Toast.show("Login successfully");
      })
      .catch((error) => {
        setloding(false);
      });
  };

  const googleSignIn = async () => {
    // await GoogleSignin.signOut();
    // await auth().signOut();
    // return;
    try {
      setloding(true);
      await GoogleSignin.hasPlayServices();
      const datarec = await GoogleSignin.signIn();
      const idToken = datarec.data.idToken;
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      const user = await auth().signInWithCredential(googleCredential);
      const data = {
        email: user?.user?.email,
        password: user?.user?.uid,
        registrationMethod: "google",
      };
      LoginApi({ data })
        .then((res) => {
          const dataget = res?.data?.role;
          if (dataget == "Professional") {
            dispatch(userAction.catagory("professional"));
          } else if (dataget == "Salon") {
            dispatch(userAction.catagory("salon"));
          } else {
            dispatch(userAction.catagory("private"));
          }
          if (res.status === 200) {
            getuser(res.data.token);
          }
        })
        .catch((error) => {
          console.log(error);
          setloding(false);
          if (
            error?.message == "User does not exist." ||
            error?.message == "User does not exist"
          ) {
            signUp(user);
          } else {
            seterr(error?.message);
          }
        });
    } catch (error) {
      console.error("Error during Google Sign-In:", error);
      setloding(false);
    }
  };
  const handleAppleSignIn = async () => {
    // appleAuth.performRequest({
    //   requestedOperation: appleAuth.Operation.REFRESH,
    // });
    // return;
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

        if (Object.keys(appleDataUser).length === 0) {
          dispatch(userAction.appleData(tokens));
          if (tokens.email == null) {
            Alert.alert("Sign in Failed");
            return;
          } else {
            setloding(true);
            const data = {
              email: tokens?.email,
              password: tokens?.user,
              registrationMethod: "apple",
            };
            LoginApi({ data })
              .then((res) => {
                const dataget = res?.data?.role;
                if (dataget == "Professional") {
                  dispatch(userAction.catagory("professional"));
                } else if (dataget == "Salon") {
                  dispatch(userAction.catagory("salon"));
                } else {
                  dispatch(userAction.catagory("private"));
                }
                if (res.status === 200) {
                  getuser(res.data.token);
                }
              })
              .catch((error) => {
                setloding(false);
                if (error?.message == "User does not exist") {
                  signUp(tokens);
                } else {
                  seterr(error?.message);
                }
              });
          }
        } else {
          if (appleDataUser.email == null) {
            Alert.alert("Sign in Failed");
            return;
          } else {
            setloding(true);
            const data = {
              email: appleDataUser?.email,
              password: appleDataUser?.user,
              registrationMethod: "apple",
            };
            LoginApi({ data })
              .then((res) => {
                const dataget = res?.data?.role;
                if (dataget == "Professional") {
                  dispatch(userAction.catagory("professional"));
                } else if (dataget == "Salon") {
                  dispatch(userAction.catagory("salon"));
                } else {
                  dispatch(userAction.catagory("private"));
                }
                if (res.status === 200) {
                  getuser(res.data.token);
                }
              })
              .catch((error) => {
                setloding(false);
                if (error?.message == "User does not exist") {
                  signUp(appleDataUser);
                } else {
                  seterr(error?.message);
                }
              });
          }
        }
      }
    } catch (error) {
      console.error("Apple Sign-In Error:", error);
    }
  };

  const signUp = (tok) => {
    const roleId = userType == "professional" ? 1 : userType == "salon" ? 2 : 3;
    const fullanmeouser =
      tok?.fullName?.givenName + " " + tok?.fullName?.familyName;

    const data = {
      fullName: fullanmeouser,
      email: tok?.email,
      password: tok?.user,
      roleId,
      registrationMethod: "apple",
    };
    SignupApi({ data })
      .then((res) => {
        const data = res?.data;
        setloding(false);
        dispatch(userAction.tempauth(data?.token));
        dispatch(userAction.tempuserid(data?.userId));
        navigation.navigate("completeprofile");
      })
      .catch((error) => {
        setloding(false);
        seterr(error?.message);
      });
  };

  return (
    <ScrollView contentContainerStyle={[styles.container, { flex: 1 }]}>
      {/* <ScrollView> */}
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <Text style={styles.titleText}>Sign In</Text>
        <Text style={styles.signinsubHeadingText}>
          Hi, Welcome back, you’ve been missed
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
            onChangeText={(txt) => setmail(txt)}
            value={mail}
            placeholder="Email Address"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#888"
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
          />
        </View>

        <View
          style={[
            styles.inputContainer,
            passwordFocused ? styles.focusedContainer : null,
          ]}
        >
          <Icon
            name="lock"
            size={20}
            color={passwordFocused ? "#AF9C80" : "gray"}
            style={styles.iconStyle}
          />
          <TextInput
            style={styles.input}
            onChangeText={(txt) => setpass(txt)}
            value={pass}
            placeholder="Password"
            secureTextEntry={!passwordFocused}
            placeholderTextColor="#888"
            // onFocus={() => setPasswordFocused(true)}
            // onBlur={() => setPasswordFocused(false)}
          />
          <TouchableOpacity
            onPress={() => setPasswordFocused(!passwordFocused)}
          >
            <Icon
              name={!passwordFocused ? "visibility-off" : "visibility"}
              size={20}
              color={!passwordFocused ? "#AF9C80" : "gray"}
            />
          </TouchableOpacity>
        </View>
        <Text
          style={styles.forgetPassword}
          onPress={() => navigation.navigate("forgotfirst")}
        >
          Forgot Password?
        </Text>
        <Text
          style={{
            fontSize: 12,
            fontFamilyL: fonts.regular,
            color: "red",
            textAlign: "center",
            marginTop: hp(5),
          }}
        >
          {err}
        </Text>
        <Button text="Sign In" top="1" mov={validApi} />
        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.socialLoginText}>Or sign in with</Text>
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
        <Text style={styles.lasttxt}>
          Don't have an account? {""}
          <Text
            style={styles.lasttxt2}
            onPress={() => navigation.navigate("signup")}
          >
            Sign up?
          </Text>
        </Text>
      </View>
      {/* </ScrollView>  */}

      <Loader status={loding} />
    </ScrollView>
  );
};

export default Signin;

const styles = StyleSheet.create({
  validIconContainer: {
    width: wp("6%"),
    height: wp("6%"),
    backgroundColor: "#AF9C80",
    borderRadius: wp("3%"),
    justifyContent: "center",
    alignItems: "center",
  },
  signinsubHeadingText: {
    fontSize: 16, // Responsive font size
    color: Colors.temp,
    textAlign: "center",
    marginBottom: hp("8%"),
  },
  container: {
    backgroundColor: "#FAF8F7",
    alignItems: "center",
    justifyContent: "center",
    padding: wp("5%"),
  },
  imageStyle: {
    width: wp("70%"),
    height: hp("35%"),
    resizeMode: "contain",
  },
  titleText: {
    marginVertical: hp("1"),
    fontSize: 24,
    fontFamily: fonts.semibold,
    color: Colors.black,
    textAlign: "center",
  },

  inputContainer: {
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    width: wp("90%"),
    marginBottom: hp("2%"),
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: wp(2),
    borderRadius: wp(3),
    height: hp(6),
  },
  focusedContainer: {
    borderColor: "#AF9C80",
    borderWidth: 2,
  },
  iconStyle: {
    marginRight: wp("1.5%"),
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: Colors.black,
  },
  forgetPassword: {
    alignSelf: "flex-end",
    color: Colors.black,
    fontSize: 12,
    fontFamily: fonts.regular,
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: wp("90%"),
    marginTop: hp("2%"),
    marginHorizontal: wp("5%"),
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
  otherlogin: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: hp(8),
    marginBottom: hp(4),
  },
  lasttxt: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: "#6A6A6A",
    textAlign: "center",
  },
  lasttxt2: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: "#AF9C80",
    textAlign: "center",
    textDecorationLine: "underline",
  },
  icn: {
    width: wp(13),
    height: wp(13),
    marginRight: wp(3),
  },
});
