import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform,
  TextInput,
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { useSelector } from "react-redux";

const Aboutus = ({ navigation, route }) => {
  const codeData = route.params?.routingData;
  const userData = useSelector((state) => state?.user?.userdata);
  const info = userData?.userInformation?.about;
  const [val, setval] = useState(info);
  const userType = useSelector((state) => state?.user?.cat);
  const [err, seterr] = useState("");
  // console.log(userData);
  const validApi = () => {
    if (val === undefined) {
      seterr("Please fill the Text Box ");
    } else {
      const routingData = {
        ...codeData,
        about: val,
      };
      navigation.navigate("completeprofile2", { routingData });
    }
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
      <ScrollView>
        <View style={styles.barview}>
          <View
            style={[
              styles.subbar,
              {
                width:
                  userType == "professional"
                    ? wp((3 / 7) * 70)
                    : wp((3 / 8) * 70),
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
          {userType == "private" ? "(3/8)" : "(3/7)"}
        </Text>
        <Text style={styles.description}>
          {userType == "salon"
            ? "Tell others about your Salon"
            : userType == "private"
            ? "Tell others about your Private Suite"
            : "Tell others about You"}
        </Text>
        <View style={styles.inputContainer}>
          <TextInput
            value={val}
            // onChangeText={(txt) => setval(txt)}
            onChangeText={(txt) => setval(txt.slice(0, 750))}
            style={styles.input}
            placeholder="Type Here:"
            multiline={true}
          />
        </View>
        <Text
          style={{
            fontSize: 12,
            fontFamilyL: fonts.regular,
            color: "black",
            textAlign: "center",
            marginTop: hp("0.2"),
            alignSelf: "flex-end",
          }}
        >
          {val?.length} / 750
        </Text>
        <Text
          style={{
            fontSize: 12,
            fontFamilyL: fonts.regular,
            color: "red",
            textAlign: "center",
            marginTop: hp("19"),
          }}
        >
          {err}
        </Text>
        <TouchableOpacity style={styles.button} onPress={() => validApi()}>
          <Text style={styles.buttonText}>Continue</Text>
          <Icon name="navigate-next" size={20} color="white" />
        </TouchableOpacity>
      </ScrollView>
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
    overflow: "hidden",
  },
  subbar: {
    height: hp(0.8),
    borderRadius: wp(2),
    backgroundColor: "#5d503c",
    overflow: "hidden",
  },
});
