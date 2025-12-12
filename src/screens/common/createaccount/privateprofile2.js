import React, { useState, useEffect, useContext } from "react";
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
  Alert,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon1 from "react-native-vector-icons/AntDesign";
import Icon2 from "react-native-vector-icons/Entypo";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import ImagePicker from "react-native-image-crop-picker";
import { useSelector, useDispatch } from "react-redux";
import { userAction } from "../../../component/redux/userdata";
import {
  SignupOnboardApi,
  SubmitDocumentApi,
  UpdateProfilePorfolioAPI,
} from "../../../apis";
import Loader from "../../../component/loader";
import Toast from "react-native-simple-toast";
// import { Image as compressImage } from "react-native-compressor";
import { compressImage } from "../../../component/imgcompress";
const Privateprofile2 = ({ navigation, route }) => {
  const codeData = route.params?.routingData;
  const userData = useSelector((state) => state?.user?.userdata);
  const token = useSelector((state) => state?.user?.auth);
  const dispatch = useDispatch();
  const userType = useSelector((state) => state?.user?.cat);
  const updates = useSelector((state) => state?.user?.updates);
  const [img, setimg] = useState([]);
  const [err, seterr] = useState("");
  const [loding, setloding] = useState(false);
  const [updateimg, setupdateimg] = useState([]);
  // const selectImages = () => {
  //   ImagePicker.openPicker({
  //     multiple: true,
  //     cropping: false,
  //     includeExif: false,
  //     maxFiles: 10,
  //   }).then(async (images) => {
  //     let selected = images;
  //     const validImages = selected.filter(
  //       (img) => typeof img === "object" && img?.path
  //     );
  //     const imagePaths = await Promise.all(
  //       validImages.map(async (image) => {
  //         const compressedImage = await compressImage(image.path);
  //         return compressedImage;
  //       })
  //     );
  //     const first10 = imagePaths.filter((_, index) => index < 10);
  //     if (updates) {
  //       setupdateimg(first10);
  //     } else {
  //       setimg(first10);
  //     }
  //   });
  // };
  const selectImages = () => {
    ImagePicker.openPicker({
      multiple: true,
      cropping: false,
      includeExif: false,
      maxFiles: 10,
    }).then(async (images) => {
      let selected = images;

      // filter valid images
      const validImages = selected.filter(
        (img) => typeof img === "object" && img?.path
      );

      // compress images
      const imagePaths = await Promise.all(
        validImages.map(async (image) => {
          const compressedImage = await compressImage(image.path);
          return compressedImage;
        })
      );

      if (updates) {
        setupdateimg((prev) => {
          const merged = [...prev, ...imagePaths];
          return merged.slice(0, 10); // keep max 10
        });
      } else {
        setimg((prev) => {
          const merged = [...prev, ...imagePaths];
          return merged.slice(0, 10); // keep max 10
        });
      }
    });
  };

  const removeimg = (ob) => {
    const filteredArray = img.filter((url) => url !== ob);
    setimg(filteredArray);
  };
  const updateremoveimg = (ob) => {
    const filteredArray = updateimg?.filter((url) => url !== ob);
    setupdateimg(filteredArray);
  };

  const validApi = () => {
    setloding(true);
    console.log(img.length, "))");
    if (img.length == 0) {
      seterr("Please upload atleast one picture");
      setloding(false);
    } else {
      if (updates === true) {
        if (updateimg.length > 0) {
          updateportfolio();
        } else {
          setloding(false);
          const routingData = {
            ...codeData,
          };
          navigation.navigate(
            userType == "salon" ? "step3" : "privateprofile",
            {
              routingData,
            }
          );
        }
      } else {
        const { profile, ...userWithoutProfile } = codeData;
        const data = {
          ...userWithoutProfile,
        };
        console.log(data, ":::");
        SignupOnboardApi({ data })
          .then((res) => {
            if (res.status === 200) {
              const id = res.data.userInformationId;
              uploadDocument(id);
            }
          })
          .catch((error) => {
            // console.log(error);
            setloding(false);
            seterr(error.message);
          });
      }
    }
  };
  const uploadDocument = async (id) => {
    const portfolioImages = img.map((img, index) => ({
      uri: img,
      type: "image/jpeg",
      name: `image_${index}.jpg`,
    }));
    const profiles = {
      uri: codeData?.profile,
      type: "image/jpeg",
      name: "image.jpg",
    };

    const data = new FormData();
    data.append("userInformationId", id);
    if (codeData?.profile !== "") {
      data.append("profile", profiles);
    }
    portfolioImages.forEach((image) => {
      data.append("portfolio", image);
    });
    console.log(JSON.stringify(data), "))))))");
    await SubmitDocumentApi({ data })
      .then((res) => {
        setloding(false);
        Toast.show("User Created successfully");
        navigation.navigate(userType == "salon" ? "step3" : "privateprofile", {
          id,
        });
      })
      .catch((error) => {
        console.log("{{{{sssfirst}}}}", JSON.stringify(error));
        setloding(false);
      });
  };

  useEffect(() => {
    if (Object.keys(userData).length !== 0) {
      const arrayimf = userData?.userInformation?.portfolio;
      if (arrayimf) {
        const urlArray = arrayimf.split(",").map((url) => url.trim());
        setimg(urlArray);
      }
    }
  }, []);

  const updateportfolio = async (ur) => {
    const portfolioImages = updateimg?.map((img, index) => ({
      uri: img,
      type: "image/jpeg",
      name: `image_${index}.jpg`,
    }));

    const data = new FormData();
    data.append("userInformationId", userData?.userInformation?.id);
    data.append("profile", null);
    portfolioImages?.forEach((image) => {
      data.append("portfolio", image);
    });
    data.append("cv", null);

    await SubmitDocumentApi({ data })
      .then((res) => {
        console.log("{{{{first}}}}", JSON.stringify(res));
        setloding(false);
        const routingData = {
          ...codeData,
        };
        navigation.navigate("step3", { routingData });
      })
      .catch((error) => {
        console.log("{{{{error}}}}", JSON.stringify(error));
        setloding(false);
      });
  };
  const updateImage = async (img, token) => {
    setloding(true);
    const data = {
      type: "portfolio",
      action: "delete",
      imageUrl: img,
    };
    await UpdateProfilePorfolioAPI({ token, data })
      .then((res) => {
        console.log(JSON.stringify(res), "{}{}{}{}");
        setimg((prev) => prev.filter((url) => url !== img));
        const portfolioArray = userData.userInformation.portfolio
          .split(",")
          .map((url) => url.trim())
          .filter((url) => url !== img.trim());
        const updatedUserData = {
          ...userData,
          userInformation: {
            ...userData.userInformation,
            portfolio: portfolioArray.join(","),
          },
        };
        dispatch(userAction.userdata(updatedUserData));
        setloding(false);
      })
      .catch((error) => {
        setloding(false);
        console.log("error in updating image", error);
      });
    // }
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
                userType == "salon"
                  ? wp((6 / 7) * 70)
                  : userType == "private"
                  ? wp((6 / 8) * 70)
                  : wp((8 / 8) * 70),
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
        {userType == "private"
          ? "(6/8)"
          : userType == "salon"
          ? "(6/7)"
          : "(8/8)"}
      </Text>
      <Text style={styles.description}>
        {userType == "salon"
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

      <ScrollView showsVerticalScrollIndicator={false} scrollEnabled>
        <View
          style={{ flexDirection: "row", flexWrap: "wrap", marginTop: hp(2) }}
        >
          {img.length != 0
            ? img.map((obj, index) => (
                <View style={styles.mainimg} key={index}>
                  <Image
                    source={{ uri: obj }}
                    resizeMode="cover"
                    style={styles.smallimg}
                  />
                  <TouchableOpacity
                    style={styles.cross}
                    onPress={() =>
                      updates == true ? updateImage(obj, token) : removeimg(obj)
                    }
                  >
                    <Icon2 name="cross" size={17} color="white" />
                  </TouchableOpacity>
                </View>
              ))
            : null}
          {updateimg?.length > 0 &&
            updateimg?.map((obj, index) => (
              <View style={styles.mainimg} key={index}>
                <Image
                  source={{ uri: obj }}
                  resizeMode="cover"
                  style={styles.smallimg}
                />
                <TouchableOpacity
                  style={styles.cross}
                  onPress={() => updateremoveimg(obj)}
                >
                  <Icon2 name="cross" size={17} color="white" />
                </TouchableOpacity>
              </View>
            ))}
        </View>
      </ScrollView>

      <Text
        style={{
          fontSize: 12,
          fontFamilyL: fonts.regular,
          color: "red",
          textAlign: "center",
          marginTop: Platform.OS == "ios" ? hp(0.5) : hp(1),
        }}
      >
        {err}
      </Text>
      <TouchableOpacity style={styles.button} onPress={() => validApi()}>
        <Text style={styles.buttonText}>Continue</Text>
        <Icon name="navigate-next" size={25} color="white" />
      </TouchableOpacity>
      <Loader status={loding} />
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
    height: Platform.OS == "ios" ? hp(36) : hp(38),
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: hp(1.5),
    backgroundColor: "red",
  },
  button: {
    flexDirection: "row",
    width: wp("90%"),
    height: hp(6),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.main,
    borderRadius: hp("10"),
    marginBottom: hp(2),

    marginTop: Platform.OS == "ios" ? hp(1) : hp("2"),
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
