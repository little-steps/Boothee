import {
  StyleSheet,
  Platform,
  TouchableOpacity,
  Image,
  Text,
  View,
} from "react-native";
import React from "react";
import Colors, { images, fonts } from "../../../constant";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import MapView from "react-native-maps";
import { useSelector } from "react-redux";

const Maplocation = ({ navigation }) => {
  const userType = useSelector((state) => state?.user?.cat);

  return (
    <View style={styles.root}>
      <MapView
        zoomEnabled={true}
        showsUserLocation={true}
        userInterfaceStyle="dark"
        mapType="standard"
        //   provider={PROVIDER_GOOGLE}
        style={{ flex: 1 }}
        initialRegion={{
          latitude: 37.78825,
          longitude: -122.4324,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      ></MapView>
      <TouchableOpacity
        style={styles.backbtn}
        onPress={() => navigation.goBack()}
      >
        <Image source={images.back} resizeMode="contain" style={styles.img} />
      </TouchableOpacity>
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
    width: wp(8),
    height: wp(8),
  },
  mapview: {
    flex: 1,
    marginTop: hp(1),
  },
  backbtn: {
    position: "absolute",
    top: hp(7),
    left: wp(3),
  },
});
