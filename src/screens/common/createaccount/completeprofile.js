import React, { useState, useContext, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform,
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import PhoneNumberInput from "react-native-phone-number-input"; // Uncomment if needed
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { AppContext } from "../../../context/AppContext"; // Import AppContext

const Completeprofile = ({ navigation, route }) => {
  const { state, setPhoneNumber } = useContext(AppContext); // Access context
  const user = route.params?.type;
  const [phoneNumber, setPhoneNumberState] = useState("456465664654");

  const handleContinue = () => {
    // Alert.alert('Continue Button Pressed', 'Navigating to completeprofile2');
    navigation.navigate("completeprofile2");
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
                  ? wp((2 / 6) * 70)
                  : state.role == "privateSuite"
                  ? wp((4 / 8) * 70)
                  : wp((2 / 7) * 70),
            },
          ]}
        />
      </View>
      <Text style={styles.description}>Please provide your phone number.</Text>
      <View style={styles.inputContainer}>
        <PhoneNumberInput
          value={phoneNumber}
          onChange={setPhoneNumber}
          defaultCode="US"
          layout="first"
          withShadow
          //   autoFocus
          //   style={{borderRadius: wp(3),}}
          containerStyle={{
            backgroundColor: Colors.white,
            height: hp(6),
            width: wp(90),
            elevation: 2,
            borderWidth: 1,
            borderColor: Colors.inputback,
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
      <TouchableOpacity style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
        <Icon name="navigate-next" size={20} color="white" />
      </TouchableOpacity>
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
    marginVertical: hp("4.5%"),
    paddingHorizontal: wp("7%"),
    fontFamily: fonts.semibold,
  },
  inputContainer: {
    justifyContent: "center",
    paddingHorizontal: wp("2%"),
    marginTop: hp("2%"),
    height: hp(6),
  },
  button: {
    flexDirection: "row",
    width: wp("90%"),
    height: hp(6),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.main,
    borderRadius: hp("10"),
    marginTop: hp("50"),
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
