import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { AppContext } from "../../../context/AppContext"; // Import the context
import ImagePicker from "react-native-image-crop-picker";

const Step2 = ({ navigation, route }) => {
  const user = route.params?.type;
  const { setSaloonLogo, state } = useContext(AppContext);
  const [img, setimg] = useState("");
  const handleContinue = () => {
    // Save the saloon logo to the context
    // setSaloonLogo('saloonLogo');
    // Navigate to the next step
    navigation.navigate(state.role === "professional" ? "pro" : "step3", {
      type: user,
    });
  };

  const selectImages = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
    }).then((image) => {
      setimg(image.path);
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Complete Profile</Text>
        <View style={{ width: 24 }} />
      </View>
      <View style={styles.barview}>
        <View
          style={[
            styles.subbar,
            {
              width:
                state.role == "saloon"
                  ? wp(70 / 5)
                  : state.role == "privateSuite"
                  ? wp((7 / 8) * 70)
                  : wp((5 / 7) * 70),
            },
          ]}
        />
      </View>
      <Text style={styles.description}>
        {state.role === "professional"
          ? "Let's add your profile picture"
          : state.role === "salon"
          ? "Let's add your saloon's logo for a personalized touch"
          : "Let's add your Private Suit's logo for a personalized touch"}
      </Text>
      <View style={styles.inputContainer}>
        <TouchableOpacity onPress={() => selectImages()}>
          {img == "" ? (
            <Image
              source={state.role === "professional" ? images.propic : images.i}
              resizeMode="contain"
              style={styles.pro}
            />
          ) : (
            <Image
              source={{ uri: img }}
              resizeMode="contain"
              style={[styles.pro, { borderRadius: wp(20) }]}
            />
          )}
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
        <Icon name="navigate-next" size={25} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Step2;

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
    textAlign: "center",
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginBottom: hp("2.5%"),
    color: Colors.black,
    paddingHorizontal: wp(4),
  },
  inputContainer: {
    justifyContent: "center",
    paddingHorizontal: wp("2%"),
    marginTop: hp("2%"),
  },
  button: {
    flexDirection: "row",
    width: wp("90%"),
    height: hp(6),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.main,
    borderRadius: hp("10"),
    marginTop: hp("33"),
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
    marginBottom: hp(5),
    alignSelf: "center",
  },
  pro: {
    width: wp(40),
    height: wp(40),
    alignSelf: "center",
    marginTop: hp(10),
  },
  barview: {
    width: wp(70),
    height: hp(0.8),
    borderRadius: wp(2),
    backgroundColor: "#c7b9a3",
    alignSelf: "center",
    marginBottom: hp(3),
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
