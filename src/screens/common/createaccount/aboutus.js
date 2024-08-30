import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform,
  TextInput,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { AppContext } from "../../../context/AppContext"; // Import AppContext

const Aboutus = ({ navigation, route }) => {
  const user = route.params?.type;
  const [val, setval] = useState("");

  const { state } = useContext(AppContext);
  // console.log(state.role);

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
                  ? wp((1 / 6) * 70)
                  : state.role == "privateSuite"
                  ? wp((1 / 8) * 70)
                  : wp((1 / 7) * 70),
            },
          ]}
        />
      </View>
      <Text style={styles.description}>
        {state.role == "saloon"
          ? "Tell others about your Salon"
          : state.role == "privateSuite"
          ? "Tell others about your Private Suit"
          : "Tell others about You"}
      </Text>
      <View style={styles.inputContainer}>
        <TextInput
          val={val}
          onChangeText={(txt) => setval(txt)}
          style={styles.input}
          placeholder="Type Here:"
        />
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate(
            state.role === "saloon"
              ? "completeprofile"
              : state.role === "privateSuite"
              ? "privateprofile"
              : "completeprofile"
          )
        }
      >
        <Text style={styles.buttonText}>Continue</Text>
        <Icon name="navigate-next" size={20} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Aboutus;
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
  },
  button: {
    flexDirection: "row",
    width: wp("90%"),
    height: hp(6),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.main,
    borderRadius: hp("10"),

    marginTop: hp("25"),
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
  pro: {
    width: wp(70),
    height: wp(70),
    alignSelf: "center",
  },
  input: {
    width: wp(90),
    height: hp(35),
    borderRadius: wp(2),
    elevation: 1,
    textAlignVertical: "top",
    paddingLeft: wp(3),
    paddingTop: hp(1.5),
    marginTop: hp(1),
    backgroundColor: Colors.white,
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
    height: hp(0.8),
    borderRadius: wp(2),
    backgroundColor: "#5d503c",
    overflow: "hidden",
  },
});
