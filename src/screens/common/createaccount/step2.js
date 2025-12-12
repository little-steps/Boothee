import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import ImagePicker from "react-native-image-crop-picker";
import { useSelector } from "react-redux";
import { UpdateProfilePorfolioAPI } from "../../../apis";
import Loader from "../../../component/loader";
import { Image as compressImage } from "react-native-compressor";

const Step2 = ({ navigation, route }) => {
  const codeData = route.params?.routingData;
  const userType = useSelector((state) => state?.user?.cat);
  const token = useSelector((state) => state?.user?.auth);
  const updates = useSelector((state) => state?.user?.updates);
  const [loding, setloding] = useState(false);
  const [err, seterr] = useState("");
  const userData = useSelector((state) => state?.user?.userdata);
  const [img, setimg] = useState(userData?.userInformation?.profile);
  console.log(img);
  const validApi = () => {
    if (img === "" || img === undefined) {
      seterr("Please upload your profile picture");
      return;
    } else {
      const routingData = {
        ...codeData,
        profile: img,
      };
      navigation.navigate("aboutus", { routingData });
    }
  };

  const selectImages = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
    }).then(async (image) => {
      const compressedImageUri = await compressImage.compress(image.path, {
        compressionMethod: "auto",
        quality: 0.5,
        maxWidth: 800,
        maxHeight: 600,
      });
      setimg(compressedImageUri);
    });
  };
  const updateImage = async (token) => {
    // const routingData = {
    //   ...codeData,
    // };
    // navigation.navigate("aboutus", { routingData });
    // return;
    if (img === "" || img === undefined) {
      seterr("Please upload your profile picture");
      return;
    } else {
      const checkimgurl = img.includes("https://boothee");
      if (checkimgurl == true) {
        const routingData = {
          ...codeData,
        };
        navigation.navigate("aboutus", { routingData });
      } else {
        setloding(true);
        const profile = {
          uri: img,
          type: "image/jpg",
          name: "imagewww.jpg",
        };
        const data = new FormData();
        data.append("type", "profile");
        data.append("action", "update");
        data.append("file", profile);
        data.append("imageUrl", userData?.userInformation?.profile);
        await UpdateProfilePorfolioAPI({ token, data })
          .then((res) => {
            setloding(false);
            const routingData = {
              ...codeData,
            };
            navigation.navigate("aboutus", { routingData });
          })
          .catch((error) => {
            setloding(false);
            console.log("error in onboard", error);
          });
      }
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
      <View style={styles.barview}>
        <View
          style={[
            styles.subbar,
            {
              width:
                userType == "professional"
                  ? wp((2 / 7) * 70)
                  : wp((2 / 8) * 70),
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
        {userType == "private" ? "(2/8)" : "(2/7)"}
      </Text>
      <Text style={styles.description}>
        {userType === "professional"
          ? "Let's add your profile picture"
          : userType === "salon"
          ? "Let's add your salon's logo for a personalized touch"
          : "Let's add your Private Suite's logo for a personalized touch"}
      </Text>
      <View style={styles.inputContainer}>
        <TouchableOpacity onPress={() => selectImages()}>
          {img == undefined ? (
            <Image
              source={userType === "professional" ? images.propic : images.i}
              resizeMode="contain"
              style={styles.pro}
            />
          ) : (
            <Image
              source={{ uri: img }}
              resizeMode="cover"
              style={[
                styles.pro,
                {
                  borderRadius: wp(20),
                  borderWidth: 1,
                  borderColor: Colors.temp,
                },
              ]}
            />
          )}
        </TouchableOpacity>
      </View>
      <Text
        style={{
          fontSize: 12,
          fontFamilyL: fonts.regular,
          color: "red",
          textAlign: "center",
          marginTop: hp("31"),
        }}
      >
        {err}
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          updates ? updateImage(token) : validApi();
        }}
      >
        <Text style={styles.buttonText}>Continue</Text>
        <Icon name="navigate-next" size={25} color="white" />
      </TouchableOpacity>
      <Loader status={loding} />
    </View>
  );
};

export default Step2;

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
    textAlign: "center",
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginBottom: hp("2.5%"),
    color: Colors.black,
    paddingHorizontal: wp(4),
  },
  inputContainer: {
    justifyContent: "center",
    paddingHorizontal: wp("2%"),
    marginTop: hp("2%"),
    // height: hp(6),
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
    marginBottom: hp(5),
    alignSelf: "center",
  },
  pro: {
    width: wp(40),
    height: wp(40),
    alignSelf: "center",
    marginTop: hp(10),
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
