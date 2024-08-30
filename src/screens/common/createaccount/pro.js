import {
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  Text,
  View,
  Platform,
} from "react-native";
import React, { useState, useContext } from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import ImagePicker from "react-native-image-crop-picker";
import Icon2 from "react-native-vector-icons/Entypo";
import DocumentPicker from "react-native-document-picker";
import { AppContext } from "../../../context/AppContext"; // Import the context

const Pro = ({ navigation, route }) => {
  const user = route.params?.type;
  const [img, setimg] = useState([]);
  const [pdf, setpdf] = useState("");
  const { setSaloonLogo, state } = useContext(AppContext);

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
  console.log(pdf);

  const selectPDF = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf],
      });

      setpdf(res[0]?.uri); // or res[0].uri if you're picking multiple
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log("User cancelled the picker");
      } else {
        console.log("Unknown error:", err);
      }
    }
  };
  const removeimg = (ob) => {
    const filteredArray = img.filter((url) => url !== ob);
    setimg(filteredArray);
  };
  const removepdf = (ob) => {
    setpdf("");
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
      {/* <Image source={images.hor} resizeMode="contain" style={styles.icn} /> */}
      <View style={styles.barview}>
        <View
          style={[
            styles.subbar,
            {
              width:
                state.role == "saloon"
                  ? wp(70 / 5)
                  : state.role == "privateSuite"
                  ? wp((7 / 8) * 70)
                  : wp((6 / 7) * 70),
            },
          ]}
        />
      </View>

      <Text style={styles.description}>
        You can upload your CV as a PDF file.{" "}
      </Text>
      <Button text="Upload CV" bor="2" mov={() => selectPDF()} />
      {pdf == "" ? null : (
        <View
          style={{
            width: wp(22),
            height: wp(19),
            borderRadius: wp(3),
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "lightgrey",
            marginTop: hp(1),
          }}
        >
          <Text
            style={{
              color: "green",
              fontSize: 10,
              fontFamily: fonts.regular,
              textAlign: "center",
            }}
          >
            Pdf{"\n"}Uploaded
          </Text>
          <TouchableOpacity style={styles.cross} onPress={() => removepdf()}>
            <Icon2 name="cross" size={17} color="white" />
          </TouchableOpacity>
        </View>
      )}
      <Text style={styles.description}>
        Display samples of your previous projects or work.
      </Text>
      <View style={styles.mid}>
        <Text style={styles.midtxt}>Potfolio:</Text>
        <TouchableOpacity onPress={() => selectImages()}>
          <Image source={images.mid} resizeMode="cover" style={styles.icns} />
        </TouchableOpacity>
      </View>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          flexWrap: "wrap",
          height: hp(40),
          justifyContent: img.length == 0 ? "center" : "flex-start",
        }}
      >
        {img.length == 0 ? (
          <Text style={styles.emp}>
            Portfolio is Empty. {"\n"}
            <Text style={[styles.emp, { color: Colors.main }]}>
              Upload
            </Text>{" "}
            your past work.
          </Text>
        ) : (
          img.map((obj) => (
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
        )}
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("step3")}
      >
        <Text style={styles.buttonText}>Continue</Text>
        <Icon name="navigate-next" size={25} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Pro;

const styles = StyleSheet.create({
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
  mid: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // paddingTop: hp(2),
    // borderTopWidth: 0.5,
    // borderTopColor: Colors.temp,
    marginTop: hp(1),
  },
  midtxt: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: Colors.black,
  },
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
  emp: {
    color: Colors.temp,
    fontFamily: fonts.medium,
    fontSize: 14,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: Colors.black,
    textAlign: "center",
    marginVertical: hp("3%"),
    paddingHorizontal: wp("7%"),
  },
  icn: {
    width: wp(60),
    marginBottom: hp(3),
    alignSelf: "center",
  },
  icns: {
    width: wp(23),
    height: hp(4),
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
