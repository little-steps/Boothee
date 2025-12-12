import {
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Image,
  Text,
  View,
  Platform,
  ScrollView,
} from "react-native";
import React, { useState, useEffect, useContext } from "react";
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
import { useSelector } from "react-redux";
import {
  SignupOnboardApi,
  SubmitDocumentApi,
  UpdateProfilePorfolioAPI,
} from "../../../apis";
import Loader from "../../../component/loader";
import Toast from "react-native-simple-toast";
// import { Image as compressImage, FileSystem } from "react-native-compressor";
import Loaderdoc from "../../../component/loaderdoc";
import { compressImage } from "../../../component/imgcompress";
const Pro = ({ navigation, route }) => {
  const userType = useSelector((state) => state?.user?.cat);
  const updates = useSelector((state) => state?.user?.updates);
  const token = useSelector((state) => state?.user?.auth);
  const userData = useSelector((state) => state?.user?.userdata);
  const cv = userData?.userInformation?.cvUrl;
  const codeData = route.params?.routingData;
  const [img, setimg] = useState([]);
  const [updateimg, setupdateimg] = useState([]);
  const [pdf, setpdf] = useState(cv == undefined ? "" : cv);
  const [err, seterr] = useState("");
  const [loding, setloding] = useState(false);
  const [lodindoc, setlodingdoc] = useState(false);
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
          return merged.slice(0, 10); // keep only first 10
        });
      } else {
        setimg((prev) => {
          const merged = [...prev, ...imagePaths];
          return merged.slice(0, 10); // keep only first 10
        });
      }
    });
  };

  useEffect(() => {
    const arrayimf = userData?.userInformation?.portfolio;
    if (arrayimf) {
      const urlArray = arrayimf.split(",").map((url) => url.trim());
      setimg(urlArray);
    }
  }, []);

  const selectPDF = async () => {
    try {
      const res = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf],
      });
      const fileSizeInBytes = res[0].size;
      if (fileSizeInBytes != null) {
        const fileSizeInKB = fileSizeInBytes / 1024;
        const fileSizeInMB = fileSizeInKB / 1024;
        if (fileSizeInMB > 2) {
          Toast.show("CV must be less than 2MB Size");
          return;
        }
      } else {
        Toast.show("CV must be less than 2MB Size");
        return;
      }
      if (updates == true) {
        updatePdf(res[0]?.uri);
      } else {
        setpdf(res[0]?.uri);
      }
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log("User cancelled the picker");
      } else {
        console.log("Unknown error:", err);
      }
    }
  };
  const removeimg = (ob) => {
    const filteredArray = img?.filter((url) => url !== ob);
    setimg(filteredArray);
  };
  const updateremoveimg = (ob) => {
    const filteredArray = updateimg?.filter((url) => url !== ob);
    setupdateimg(filteredArray);
  };
  const removepdf = (ob) => {
    setpdf("");
  };
  const validApi = () => {
    if (updates == true) {
      if (updateimg.length > 0) {
        updateportfolio();
      } else {
        const routingData = {
          ...codeData,
        };
        navigation.navigate("step3", { routingData });
      }
    }
    setloding(true);

    if (img.length == 0) {
      Toast.show("Please upload your portfolio");
      setloding(false);
      return;
    } else {
      const data = {
        ...codeData,
      };

      SignupOnboardApi({ data })
        .then((res) => {
          setloding(false);

          if (res.status === 200) {
            const id = res.data.userInformationId;
            uploadDocument(id);
          }
        })
        .catch((error) => {
          setloding(false);
          seterr(error.message);
        });
    }
  };

  const uploadDocument = async (id) => {
    setlodingdoc(true);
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

    const cvis = {
      uri: pdf,
      type: "application/pdf", // MIME type for PDF
      name: "document.pdf", // Name of the PDF file
    };

    const data = new FormData();
    data.append("userInformationId", id);
    data.append("profile", codeData?.profile != undefined ? profiles : null);
    portfolioImages?.forEach((image) => {
      data.append("portfolio", image);
    });
    data.append("cv", pdf == "" ? null : cvis);
    await SubmitDocumentApi({ data })
      .then((res) => {
        setlodingdoc(false);
        navigation.navigate("step3", { id });
      })
      .catch((error) => {
        setlodingdoc(false);
        seterr(error);
      });
  };

  const updatePdf = async (ur) => {
    setTimeout(() => {
      setloding(true);
    }, 200);
    const cvis = {
      uri: ur,
      type: "application/pdf", // MIME type for PDF
      name: "documenthh.pdf", // Name of the PDF file
    };
    const data = new FormData();
    data.append("file", cvis);
    data.append("type", "cvUrl");
    data.append("action", "update");
    await UpdateProfilePorfolioAPI({ token, data })
      .then((res) => {
        setloding(false);
        Toast.show("CV Updated successfully");
      })
      .catch((error) => {
        setloding(false);
      });
  };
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
        setloding(false);
        const routingData = {
          ...codeData,
        };
        navigation.navigate("step3", { routingData });
      })
      .catch((error) => {
        setloding(false);
        seterr(error);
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
      <ScrollView showsVerticalScrollIndicator={false}>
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
                width: wp((6 / 7) * 70),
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
          {"(6/7)"}
        </Text>
        <Text style={styles.description}>
          You can upload your CV as a PDF file.{" "}
        </Text>
        <Button
          text={updates ? "Update CV" : "Upload CV"}
          bor="2"
          mov={() => selectPDF()}
        />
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
            <TouchableOpacity
              style={styles.cross}
              onPress={() => (updates ? null : removepdf())}
              activeOpacity={1}
            >
              <Icon2 name="cross" size={17} color="white" />
            </TouchableOpacity>
          </View>
        )}
        <Text style={styles.description}>
          Display samples of your previous projects or work.
        </Text>
        <View style={styles.mid}>
          <Text style={styles.midtxt}>Portfolio:</Text>
          <TouchableOpacity onPress={() => selectImages()}>
            <Image source={images.mid} resizeMode="cover" style={styles.icns} />
          </TouchableOpacity>
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ flex: 1 }}
          nestedScrollEnabled={true}
        >
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              marginTop: hp(2),
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {img.length == 0 && updateimg.length == 0 ? (
              <Text style={styles.emp}>
                Portfolio is Empty. {"\n"}
                <Text style={[styles.emp, { color: Colors.main }]}>
                  Upload
                </Text>{" "}
                your past work.
              </Text>
            ) : (
              <>
                {img?.map((obj, index) => (
                  <View style={styles.mainimg} key={index}>
                    <Image
                      source={{ uri: obj }}
                      resizeMode="cover"
                      style={styles.smallimg}
                    />
                    <TouchableOpacity
                      style={styles.cross}
                      onPress={() => updateImage(obj, token)}
                    >
                      <Icon2 name="cross" size={17} color="white" />
                    </TouchableOpacity>
                  </View>
                ))}
                {updateimg?.length > 0 &&
                  updateimg?.map((obj) => (
                    <View style={styles.mainimg}>
                      <Image
                        source={{ uri: obj }}
                        resizeMode="contain"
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
              </>
            )}
          </View>
        </ScrollView>

        <TouchableOpacity style={styles.button} onPress={() => validApi()}>
          <Text style={styles.buttonText}>Continue</Text>
          <Icon name="navigate-next" size={25} color="white" />
        </TouchableOpacity>
      </ScrollView>
      <Loader status={loding} />
      <Loaderdoc status={lodindoc} />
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
