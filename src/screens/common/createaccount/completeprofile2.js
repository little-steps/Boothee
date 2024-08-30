import React, { useState, useContext, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform,
  PermissionsAndroid,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { AppContext } from "../../../context/AppContext"; // Import AppContext
import Geolocation from "react-native-geolocation-service";

const Completeprofile2 = ({ navigation, route }) => {
  useEffect(() => {
    if (Platform.OS === "android") {
      requestLocationPermission();
    } else {
      getLocation();
    }
  }, []);

  const user = route.params?.type;
  const { setLocation, state } = useContext(AppContext); // Access the setLocation function from context
  const handleAllowLocation = () => {
    requestLocationPermission();
    const simulatedLocation = "Los Angeles, USA";
    setLocation(simulatedLocation);
    navigation.navigate("location", { type: user });
  };

  const handleEnterLocationManually = () => {
    const manualLocation = "San Francisco, USA";
    setLocation(manualLocation);
    navigation.navigate("location", { type: user }); // Navigate to the next screen
  };

  const [location, setlocation] = useState({});
  const requestLocationPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: "Location Permission",
          message: "This app needs access to your location.",
          buttonNeutral: "Ask Me Later",
          buttonNegative: "Cancel",
          buttonPositive: "OK",
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        getLocation();
      } else {
        console.log("Location permission denied");
      }
    } catch (err) {
      console.warn(err);
    }
  };
  const getLocation = () => {
    Geolocation.getCurrentPosition(
      (position) => {
        setlocation(position.coords);
        console.log(position);
      },
      (error) => {
        console.log(error.code, error.message);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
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
                  ? wp((3 / 6) * 70)
                  : state.role == "privateSuite"
                  ? wp((5 / 8) * 70)
                  : wp((3 / 7) * 70),
            },
          ]}
        />
      </View>
      <Text style={styles.description}>
        {state.role == "saloon"
          ? "Tell us where your Salon is located"
          : state.role == "privateSuite"
          ? "Tell us where your Private Suit is located"
          : "Indicate your preferred location or area for employment"}
      </Text>
      <View style={styles.inputContainer}>
        <Image
          source={images.profile}
          resizeMode="contain"
          style={styles.pro}
        />
      </View>
      <Text>{JSON.stringify(location)}</Text>
      <TouchableOpacity style={styles.button} onPress={handleAllowLocation}>
        <Text style={styles.buttonText}>Allow Location Access</Text>
        <Icon name="navigate-next" size={25} color="white" />
      </TouchableOpacity>
      <View style={styles.containerSkip}>
        <TouchableOpacity
          style={styles.skipButton}
          onPress={handleEnterLocationManually}
        >
          <Text style={styles.skipText}>Enter Location Manually</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Completeprofile2;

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
  },
  button: {
    flexDirection: "row",
    width: wp("90%"),
    height: hp(6),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.main,
    borderRadius: hp("10"),
    marginTop: hp("23"),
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
