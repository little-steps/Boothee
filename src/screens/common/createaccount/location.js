import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  TextInput,
  ScrollView,
  Platform,
} from "react-native";
import React, { useState } from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon1 from "react-native-vector-icons/Entypo";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { useSelector } from "react-redux";

const Location = ({ navigation, route }) => {
  const userType = useSelector((state) => state?.user?.cat);

  const user = route.params?.type;
  const [address, setaddress] = useState();
  const [city, setcity] = useState();
  const [loc, setloc] = useState({});
  const [country, setcountry] = useState();
  const [password, setpassword] = useState("");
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

      <View style={styles.inputContainer}>
        <Icon name="search" size={20} color={"grey"} style={styles.iconStyle} />
        <GooglePlacesAutocomplete
          placeholder="Search Location"
          minLength={2}
          returnKeyType={"default"}
          fetchDetails={true}
          keyboardShouldPersistTaps={"handled"}
          enablePoweredByContainer={false}
          styles={{
            textInputContainer: {
              backgroundColor: "transparent",
            },
            textInput: {
              marginLeft: 0,
              marginRight: 0,
              marginTop: 0,
              marginBottom: 0,
              // height: 30,
              color: "#5d5d5d",
              fontSize: 14,
              paddingLeft: wp(1),
            },
            predefinedPlacesDescription: {
              color: "#1faadb",
            },
            listView: {
              top: 30,
              width: wp(75),
              borderRadius: 10,
              backgroundColor: "white",
              position: "absolute",
              color: Colors.black,
              elevation: 5, // Increase elevation for Android
              zIndex: 1000,
            },
          }}
          query={{
            key: "AIzaSyAI-CFlK9DidWoWRwjbFq8_nzLO0lrs9y4",
            language: "en",
          }}
          onPress={(data, details = null) => {
            console.log(details);
            setaddress(data.description);
            setloc(details?.geometry?.location);
            setcity(details?.name);
            setcountry(data?.terms[data?.terms.length - 1].value);
            // console.log("Data:", JSON.stringify(data));
            // console.log("Details:", JSON.stringify(details));
          }}
        />
        <TouchableOpacity>
          <Icon1 name="cross" size={20} color={"#AF9C80"} />
        </TouchableOpacity>
      </View>

      {/* <Text style={styles.search}>Search Results</Text>z */}

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("step1", { type: user })}
      >
        <Text style={styles.buttonText}>Continue</Text>
        <Icon name="navigate-next" size={25} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Location;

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
    marginBottom: hp(2),
  },

  headerTitle: {
    textAlign: "center",
    color: Colors.black,
    fontFamily: fonts.medium,
    fontSize: 18,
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
  },
  search: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginVertical: hp(2),
    color: Colors.black,
  },
  re: {
    fontSize: 13,
    fontFamily: fonts.regular,
    color: Colors.temp,
  },
  button: {
    flexDirection: "row",
    width: wp("90%"),
    height: hp(6),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.main,
    borderRadius: hp("10"),

    marginTop: hp("70"),
  },
  buttonText: {
    color: Colors.white,
    marginRight: wp("2%"),
    fontSize: 16,
    fontFamily: fonts.medium,
    letterSpacing: 1,
  },
});
