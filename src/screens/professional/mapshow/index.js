import {
  StyleSheet,
  Platform,
  TouchableOpacity,
  Image,
  Text,
  View,
  StatusBar,
} from "react-native";
import React from "react";
import Colors, { images, fonts } from "../../../constant";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useSelector } from "react-redux";
import Button from "../../../component/button";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

const Maplocation = ({ navigation, route }) => {
  const coordinates = route.params?.cords;
  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor="transparent"
        translucent
        barStyle="dark-content"
      />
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

      <View style={styles.backbtnview}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={images?.pp} resizeMode="cover" style={styles.img} />
        </TouchableOpacity>
        <Button
          text="See in this place"
          top="1"
          mov={() => console.log("first")}
        />
      </View>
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
