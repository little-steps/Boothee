import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform,
  ScrollView,
} from "react-native";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import Geolocation from "react-native-geolocation-service";
import { useSelector } from "react-redux";
import Geocoder from "react-native-geocoding";
import Loader from "../../../component/loader";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import Icon from "react-native-vector-icons/MaterialIcons";

import { SafeAreaView } from "react-native-safe-area-context";

const Completeprofile2 = ({ navigation, route }) => {
  const userType = useSelector((state) => state?.user?.cat);
  const codeData = route.params?.routingData;
  const [check, setcheck] = useState(false);
  const [origin, setOrigin] = useState({
    latitude: 0,
    longitude: 0,
  });
  Geocoder.init("AIzaSyAjjpoidZa_tUBhrnSAdRTzw4hUhV7L1W0");
  // Geocoder.init("AIzaSyAI-CFlK9DidWoWRwjbFq8_nzLO0lrs9y4");
  const [loding, setloding] = useState(false);
  const [address, setaddress] = useState();
  const [city, setcity] = useState();
  const [country, setcountry] = useState();
  const userData = useSelector((state) => state?.user?.userdata);
  const [first, setfirst] = useState(false);
  const [sec, setsec] = useState(true);
  const getLocation = async () => {
    setloding(true);
    if (city !== undefined) {
      const cudata = {
        locCoordinates: `${origin.latitude},${origin.longitude}`,
        state: country,
        city: city,
      };
      setloding(false);

      const routingData = {
        ...codeData,
        ...cudata,
      };

      setTimeout(() => {
        navigation.navigate("step1", { routingData });
      }, 500);
    } else {
      await getCityAndCountry(origin.latitude, origin.longitude).then((dt) => {
        const cudata = {
          locCoordinates: `${origin.latitude},${origin.longitude}`,
          state: dt?.country,
          city: dt?.city,
        };
        setloding(false);

        const routingData = {
          ...codeData,
          ...cudata,
        };

        setTimeout(() => {
          navigation.navigate("step1", { routingData });
        }, 500);
      });
    }
  };
  const getCityAndCountry = async (latitude, longitude) => {
    try {
      const response = await Geocoder.from(latitude, longitude);
      if (response.results.length > 0) {
        const addressComponents = response?.results[0]?.address_components;
        let city = "";
        let country = "";

        for (const component of addressComponents) {
          if (component.types.includes("locality")) {
            city = component.long_name; // This gives the city name
            setcity(component.long_name);
          }
          if (component.types.includes("country")) {
            country = component.long_name;
            setcountry(component.long_name);
          }
        }
        return { city, country };
      }
    } catch (error) {
      console.log("-----", error);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      const getLocations = () => {
        Geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords;
            setOrigin({ latitude, longitude });
            getCityAndCountry(latitude, longitude);
          },
          (error) => {
            if (error.code === 3) {
              console.log("Retrying to get location...");
            }
          },
          { enableHighAccuracy: true, timeout: 30000, maximumAge: 1000 }
        );
      };
      getLocations();
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    setTimeout(() => {
      const getups = userData?.userInformation?.locCoordinates;
      if (getups) {
        const [latitude, longitude] = getups.split(",").map(Number);

        setOrigin({
          latitude: latitude,
          longitude: longitude,
        });
      }
    }, 500);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="transparent"
        translucent
        barStyle="dark-content"
      />
      {/* <ScrollView contentContainerStyle={{ flex: 1 }}>
        {!loding ? (
          <MapView
            provider={PROVIDER_GOOGLE}
            style={{ flex: 1 }}
            region={{
              latitude: origin?.latitude,
              longitude: origin?.longitude,
              latitudeDelta: 2,
              longitudeDelta: 2,
            }}
            zoomEnabled={true}
          >
            <Marker
              draggable
              coordinate={origin}
              onDragEnd={(e) =>
                setOrigin({
                  latitude: e.nativeEvent?.coordinate?.latitude,
                  longitude: e.nativeEvent?.coordinate?.longitude,
                })
              }
              title="Hold and Drag the pin"
              pinColor={"skyblue"}
            />
          </MapView>
        ) : null}
      </ScrollView> */}
      <View
        style={{
          // position: "absolute",
          paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
          height: hp(25),
          alignItems: "center",
          zIndex: 1000,
          paddingHorizontal: wp(5),
        }}
      >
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
                  userType == "professional"
                    ? wp((4 / 7) * 70)
                    : wp((4 / 8) * 70),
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
            alignSelf: "flex-end",
          }}
        >
          {userType == "private" ? "(4/8)" : "(4/7)"}
        </Text>
        <Text style={styles.description}>
          {userType == "salon"
            ? "Tell us where your Salon is located"
            : userType == "private"
            ? "Tell us where your Private Suite is located"
            : "Indicate your preferred location or area for employment"}
        </Text>
        <View style={styles.inputContainers}>
          <Icon
            name="search"
            size={20}
            color={"grey"}
            style={styles.iconStyle}
          />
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
                color: "#5d5d5d",
                width: wp(90),
                fontSize: 14,
                paddingLeft: wp(1),
              },
              predefinedPlacesDescription: {
                color: "#1faadb",
              },
              listView: {
                top: 42,
                width: wp(75),
                borderRadius: 10,
                backgroundColor: "white",
                position: "absolute",
                color: Colors.black,
                elevation: 5, // Increase elevation for Android
              },
            }}
            query={{
              key: "AIzaSyAjjpoidZa_tUBhrnSAdRTzw4hUhV7L1W0",
              // key: "AIzaSyAI-CFlK9DidWoWRwjbFq8_nzLO0lrs9y4",
              language: "en",
            }}
            onPress={(data, details = null) => {
              setfirst(true);
              setsec(false);
              setaddress(data.description);
              setOrigin({
                latitude: details?.geometry?.location?.lat,
                longitude: details?.geometry?.location?.lng,
              });
              // setcity(details?.name);
              // setcountry(data?.terms[data?.terms.length - 1].value);
              const addressComponents = details?.address_components;
              for (const component of addressComponents) {
                if (component.types.includes("locality")) {
                  setcity(component.long_name);
                }
                if (component.types.includes("country")) {
                  setcountry(component.long_name);
                }
              }
            }}
          />
          {/* <TouchableOpacity>
            <Icon1 name="cross" size={20} color={"#AF9C80"} />
          </TouchableOpacity> */}
        </View>
      </View>
      <View
        style={{
          position: "absolute",
          height: hp(10),
          paddingHorizontal: wp(5),
          bottom: 0,
          backgroundColor: "transparent",
        }}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "flex-end",
            marginBottom: hp(2),
          }}
        >
          <TouchableOpacity
            style={[
              styles.button,
              {
                backgroundColor: "white",
                marginBottom: hp(2),
                borderColor: Colors.main,
                borderWidth: 1.5,
              },
            ]}
            onPress={getLocation}
            disabled={!sec}
          >
            <Text style={[styles.buttonText, { color: Colors.main }]}>
              Use My Current Location
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={getLocation}
            disabled={!first}
          >
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Loader status={loding} />
    </View>
  );
};

export default Completeprofile2;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FAF8F7",
    flex: 1,
  },
  inputContainers: {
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
    marginVertical: hp("1.5%"),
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
