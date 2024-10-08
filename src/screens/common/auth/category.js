import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Modal,
  StatusBar,
  SafeAreaView,
  ImageBackground,
  PermissionsAndroid,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Colors, { images, fonts } from "../../../constant";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useDispatch, useSelector } from "react-redux";
import { userAction } from "../../../component/redux/userdata";
import SplashScreen from "react-native-splash-screen";

const Category = ({ navigation }) => {
  const dispatch = useDispatch();
  const [modalVisible, setModalVisible] = useState(false);
  const openModal = () => setModalVisible(true);
  const closeModal = () => setModalVisible(false);
  const handleContinue = (type) => {
    closeModal();
    dispatch(userAction.catagory(type));
    navigation.navigate("signin");
  };
  useEffect(() => {
    SplashScreen.hide();
  }, []);
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View style={styles.content}>
        <Text style={styles.titleText}>Continue As?</Text>
        <Text style={styles.subtitleText}>
          To start, please choose a category.
        </Text>
        <View style={styles.imageContainer}>
          <TouchableOpacity onPress={() => handleContinue("professional")}>
            <ImageBackground
              resizeMode="contain"
              source={images.c1}
              style={styles.imageStyle}
            >
              <Text style={styles.txt}>Professional</Text>
            </ImageBackground>
          </TouchableOpacity>
          <TouchableOpacity onPress={openModal}>
            <ImageBackground
              resizeMode="contain"
              source={images.c2}
              style={styles.imageStyle}
            >
              <Text style={styles.txt}>Salon/Private Suite</Text>
            </ImageBackground>
          </TouchableOpacity>
        </View>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={closeModal}
        >
          <View style={styles.modalOverlay}>
            <TouchableOpacity
              style={{ height: hp(74) }}
              onPress={() => setModalVisible(false)}
            ></TouchableOpacity>
            <View style={styles.modalContent}>
              <TouchableOpacity
                style={styles.buttonStyle}
                onPress={() => handleContinue("salon")}
              >
                <Text style={styles.buttonTextStyle}>Continue as a Salon</Text>
                <Icon name="navigate-next" size={25} color="black" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.buttonStyle}
                onPress={() => handleContinue("private")}
              >
                <Text style={styles.buttonTextStyle}>
                  Continue as Private Suite
                </Text>
                <Icon name="navigate-next" size={25} color="black" />
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
};

export default Category;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF8F7",
    // paddingTop:  Platform.OS == 'ios' ? hp(0): hp(5),
  },
  content: {
    marginTop: hp(17),
  },
  imageContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: wp("100%"),
    marginTop: hp("8%"),
  },
  imageStyle: {
    width: wp("40"), // Responsive width
    height: hp("27"), // Responsive height
    borderRadius: 20,
    overflow: "hidden",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  titleText: {
    marginTop: hp("2%"),
    fontSize: 24,
    fontFamily: fonts.semibold,
    color: Colors.black,
    textAlign: "center",
  },
  subtitleText: {
    fontSize: 16, // Responsive font size
    color: Colors.temp,
    textAlign: "center",
    marginTop: hp("1%"),
    marginHorizontal: wp("10%"),
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    height: hp("26"), // Responsive height
    backgroundColor: "#F0ECE6",
    justifyContent: "space-evenly",
    alignItems: "center",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: wp("5%"),
  },
  buttonStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    width: wp("80%"), // Responsive width
    height: hp(6),
    paddingHorizontal: 10,
    borderRadius: wp(3),
  },
  buttonTextStyle: {
    fontSize: 14,
    color: Colors.temp,
    fontFamily: fonts.medium,
  },
  txt: {
    fontSize: 14,
    color: "white",
    marginBottom: hp(1),
    fontFamily: fonts.regular,
  },
  cross: {
    position: "absolute",
    backgroundColor: Colors.main,
    top: wp(1.5),
    right: wp(2),
    width: wp(5),
    height: wp(5),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: wp(4),
  },
});
