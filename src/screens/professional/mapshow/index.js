import {
  StyleSheet,
  Platform,
  TouchableOpacity,
  Image,
  Text,
  View,
  StatusBar,
} from "react-native";
import React, { useState } from "react";
import Colors, { images, fonts } from "../../../constant";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useSelector } from "react-redux";
import Button from "../../../component/button";
import MapView, { Marker, Callout, PROVIDER_GOOGLE } from "react-native-maps";
import Loader from "../../../component/loader";
import Toast from "react-native-simple-toast";
import { GetUserLatLongHomeAPI } from "../../../apis";
import { LogoutFun } from "../../../component/logout";
const Maplocation = ({ navigation, route }) => {
  const [locationList, setLocationList] = useState([]);
  const [latitude, setlatitude] = useState("");
  const [longitude, setlongitude] = useState("");
  const coordinates = route.params?.cords;
  const [loding, setloding] = useState(false);
  const token = useSelector((state) => state?.user?.auth);
  const role = route.params?.role;
  const useridid = route.params?.id;
  const logout = LogoutFun();
  const LatLongDataAPI = async (token) => {
    setloding(true);
    const lat = parseFloat(latitude);
    const long = parseFloat(longitude);

    const data = {
      lat: lat,
      lng: long,
    };
    await GetUserLatLongHomeAPI({ token, data })
      .then((res) => {
        console.log(">>>>>", JSON.stringify(res));
        const combinedData = [
          ...res?.data?.salons,
          ...res?.data?.privateSuites,
        ];
        const formattedLocations = combinedData?.map((item, index) => {
          const [lat, long] = item.locCoordinates.split(",").map(Number);
          return {
            id: index + 1,
            lat: lat,
            long: long,
          };
        });
        setloding(false);

        setLocationList(formattedLocations);
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        setloding(false);
        console.log("_____error in Token API______", error);
      });
  };
  // console.log("///", location?.name);
  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor="transparent"
        translucent
        barStyle="dark-content"
      />
      {locationList?.length > 0 ? (
        <View style={{ flex: 1 }}>
          <MapView
            provider={PROVIDER_GOOGLE}
            style={{ flex: 1 }}
            region={{
              latitude: locationList[0]?.lat,
              longitude: locationList[0]?.long,
              latitudeDelta: 2,
              longitudeDelta: 2,
            }}
            onRegionChangeComplete={(obj) => {
              const { latitude, longitude } = obj;
              setlatitude(latitude);
              setlongitude(longitude);
            }}
            // scrollEnabled={true}
            // zoomEnabled={true}
            // pitchEnabled={true}
            // rotateEnabled={true}
          >
            {locationList?.map((location) => (
              <Marker
                coordinate={{
                  latitude: location?.lat,
                  longitude: location?.long,
                }}
                // title="Hold and Drag the pin"
                pinColor={"skyblue"}
                draggable={false}
              />
            ))}
          </MapView>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <MapView
            provider={PROVIDER_GOOGLE}
            style={{ flex: 1 }}
            region={{
              latitude: coordinates[0]?.lat,
              longitude: coordinates[0]?.long,
              latitudeDelta: 2,
              longitudeDelta: 2,
            }}
            onRegionChangeComplete={(obj) => {
              const { latitude, longitude } = obj;
              setlatitude(latitude);
              setlongitude(longitude);
            }}
            // scrollEnabled={true}
            // zoomEnabled={true}
            // pitchEnabled={true}
            // rotateEnabled={true}
          >
            {coordinates?.map((location, index) => (
              <Marker
                key={index}
                coordinate={{
                  latitude: location?.lat,
                  longitude: location?.long,
                }}
                pinColor="skyblue"
                draggable={false}
                onPress={() =>
                  // navigation.navigate("salonprofile", { userId: location?.id })
                  {
                    coordinates.length > 1
                      ? location?.roleId == 2
                        ? navigation.navigate("salonprofile", {
                            userId: location?.userId,
                          })
                        : location?.roleId == 3
                        ? navigation.navigate("privateprofiledetail", {
                            userId: location?.userId,
                          })
                        : navigation.navigate("profiledetail", {
                            userId: location?.userId,
                          })
                      : role == 2
                      ? navigation.navigate("salonprofile", {
                          userId: useridid,
                        })
                      : role == 3
                      ? navigation.navigate("privateprofiledetail", {
                          userId: useridid,
                        })
                      : navigation.navigate("profiledetail", {
                          userId: useridid,
                        });
                  }
                }
                anchor={{ x: 0.5, y: 1 }} // Ensures text is positioned above the marker
              >
                {/* Wrapper for both text and marker */}
                <View style={{ alignItems: "center" }}>
                  {/* Label Above the Marker */}
                  <View
                    style={{
                      backgroundColor: "white",
                      paddingVertical: 3,
                      paddingHorizontal: 8,
                      borderRadius: 5,
                      elevation: 5, // Android shadow
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.3,
                      shadowRadius: 2,
                      marginBottom: 5, // Space between text and pin
                    }}
                  >
                    <Text style={{ fontSize: 12, fontWeight: "bold" }}>
                      {coordinates.length > 1
                        ? location?.name
                        : route.params?.nm}
                    </Text>
                  </View>

                  {/* Default Marker (Ensures the pin is visible) */}
                  <Image
                    source={images.pn} // Use a custom pin image OR remove this to keep default marker
                    style={{ width: 30, height: 30, resizeMode: "contain" }}
                  />
                </View>
              </Marker>
            ))}
          </MapView>
        </View>
      )}
      <View style={styles.backbtnview} pointerEvents="box-none">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={images?.pp} resizeMode="cover" style={styles.img} />
        </TouchableOpacity>
        {coordinates.length > 1 ? (
          <Button
            text="See in this place"
            top="1"
            mov={() => LatLongDataAPI(token)}
          />
        ) : null}
      </View>
      <Loader status={loding} />
    </View>
  );
};

export default Maplocation;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.white,
    // paddingTop: hp(7),
    // paddingHorizontal: wp(5),
  },
  img: {
    width: wp(12),
    height: wp(12),
  },
  mapview: {
    flex: 1,
    marginTop: hp(1),
  },
  backbtnview: {
    position: "absolute",
    top: Platform.OS == "ios" ? hp(1) : hp(7),
    left: wp(3),
    height: hp(87),
    justifyContent: "space-between",
    zIndex: 1,
  },
});
