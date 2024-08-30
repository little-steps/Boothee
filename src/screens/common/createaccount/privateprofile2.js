import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  ScrollView,
  TextInput,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon1 from "react-native-vector-icons/AntDesign";
import Icon2 from "react-native-vector-icons/Entypo";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { AppContext } from "../../../context/AppContext"; // Import AppContext
import ImagePicker from "react-native-image-crop-picker";

const Privateprofile2 = ({ navigation }) => {
  const [val, setval] = useState("");
  const { state, setPhoneNumber } = useContext(AppContext); // Access context
  const [img, setimg] = useState([]);
  const selectImages = () => {
    ImagePicker.openPicker({
      multiple: true, // Allow multiple image selection
      width: 300,
      height: 400,
      cropping: true,
    }).then((images) => {
      const imagePaths = images.map((image) => image.path);
      setimg(imagePaths);
    });
  };
  const removeimg = (ob) => {
    const filteredArray = img.filter((url) => url !== ob);
    setimg(filteredArray);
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
                  ? wp(70 / 6)
                  : state.role == "privateSuite"
                  ? wp((3 / 8) * 70)
                  : wp(70 / 7),
            },
          ]}
        />
      </View>
      <Text style={styles.description}>
        {state.role == "saloon"
          ? "Upload Pictures of Your Salon"
          : "Upload Pictures of Your Private Suite"}
      </Text>
      <TouchableOpacity
        style={{
          width: wp(85),
          height: hp(25),
          borderWidth: 0.5,
          borderColor: Colors.temp,
          borderRadius: wp(3),
          alignSelf: "center",
          alignItems: "center",
          justifyContent: "center",
        }}
        onPress={() => selectImages()}
      >
        <Icon1 name="clouduploado" size={44} color={Colors.temp} />
        <Text
          style={{
            fontSize: 16,
            color: Colors.temp,
            fontFamily: fonts.regular,
            marginTop: hp(0.3),
            letterSpacing: 1,
          }}
        >
          Upload
        </Text>
      </TouchableOpacity>

      <View style={styles.imgview}>
        {/* <ScrollView> */}
        {img.length != 0
          ? img.map((obj) => (
              <View style={styles.mainimg}>
                <Image
                  source={{ uri: obj }}
                  resizeMode="covers"
                  style={styles.smallimg}
                />
                <TouchableOpacity
                  style={styles.cross}
                  onPress={() => removeimg(obj)}
                >
                  <Icon2 name="cross" size={17} color="white" />
                </TouchableOpacity>
              </View>
            ))
          : null}
        {/* </ScrollView> */}
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate(
            state.role == "saloon" ? "privateprofile2" : "completeprofile"
          )
        }
      >
        <Text style={styles.buttonText}>Continue</Text>
        <Icon name="navigate-next" size={25} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Privateprofile2;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
  },
  priv: {
    width: wp(85),
    height: hp(25),
    borderRadius: wp(5),
    alignSelf: "center",
  },
  input: {
    backgroundColor: Colors.white,
    width: wp(40),
    height: hp(5),
    borderRadius: wp(2),
    marginLeft: wp(3),
    textAlign: "center",
    borderWidth: 1,
    borderColor: "#b6b6c27d",
    // marginLeft: wp(4),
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
    textAlign: "center",
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginBottom: hp("4.5%"),
    color: Colors.black,
    paddingHorizontal: wp(10),
  },
  icn: {
    width: wp(60),
    marginBottom: hp(5),
    alignSelf: "center",
  },
  imgview: {
    height: hp(40),
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: hp(1.5),
  },
  button: {
    flexDirection: "row",
    width: wp("90%"),
    height: hp(6),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.main,
    borderRadius: hp("10"),

    marginTop: hp("3"),
  },
  buttonText: {
    color: Colors.white,
    marginRight: wp("2%"),
    fontSize: 16,
    fontFamily: fonts.medium,
    letterSpacing: 1,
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
  smallimg: {
    width: wp(25),
    height: hp(13),
    borderRadius: wp(3),
  },
  cross: {
    width: wp(5),
    height: wp(5),
    borderRadius: wp(3),
    position: "absolute",
    right: hp(-0.5),
    bottom: hp(-0.5),
    backgroundColor: "red",
    alignItems: "center",
    justifyContent: "center",
  },
  mainimg: {
    width: wp(25),
    height: hp(13),
    borderRadius: wp(3),
    marginRight: wp(2),
    marginBottom: hp(2),
  },
});
