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
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import Loader from "../../../component/loader";
import Toast from "react-native-simple-toast";
import { GetUserLatLongHomeAPI } from "../../../apis";
const Maplocation = ({ navigation, route }) => {
  const [locationList, setLocationList] = useState([]);
  const [latitude, setlatitude] = useState("");
  const [longitude, setlongitude] = useState("");
  const coordinates = route.params?.cords;
  const [loding, setloding] = useState(false);
  const token = useSelector((state) => state?.user?.auth);

  console.log(locationList);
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
        console.log(res);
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
        setloding(false);
        console.log("_____error in Token API______", error);
      });
  };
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
          >
            {locationList?.map((location) => (
              <Marker
                coordinate={{
                  latitude: location?.lat,
                  longitude: location?.long,
                }}
                title="Hold and Drag the pin"
                pinColor={"skyblue"}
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
          >
            {coordinates?.map((location) => (
              <Marker
                coordinate={{
                  latitude: location?.lat,
                  longitude: location?.long,
                }}
                title="Hold and Drag the pin"
                pinColor={"skyblue"}
              />
            ))}
          </MapView>
        </View>
      )}

      <View style={styles.backbtnview}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={images?.pp} resizeMode="cover" style={styles.img} />
        </TouchableOpacity>
        <Button
          text="See in this place"
          top="1"
          mov={() => LatLongDataAPI(token)}
        />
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
    top: hp(7),
    left: wp(3),
    height: hp(95),
    justifyContent: "space-between",
  },
});
