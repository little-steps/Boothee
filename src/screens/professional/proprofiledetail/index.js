import React, { useEffect, useState } from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
  PermissionsAndroid,
  Modal,
  Dimensions,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon2 from "react-native-vector-icons/Ionicons";
import Icon4 from "react-native-vector-icons/SimpleLineIcons";
import Icon1 from "react-native-vector-icons/Feather";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import { useSelector, useDispatch } from "react-redux";
import { userAction } from "../../../component/redux/userdata";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Loader from "../../../component/loader";
import ImageView from "react-native-image-viewing";
import Toast from "react-native-simple-toast";
import RNFS from "react-native-fs";
import Pdf from "react-native-pdf";

const Proprofiledetail = ({ navigation }) => {
  const [urlArray, setUrlArray] = useState([]);
  const [visible, setIsVisible] = useState(false);
  const [visimg, setvisimg] = useState([]);
  const userData = useSelector((state) => state?.user?.userdata);
  const allcat = useSelector((state) => state?.user?.categories);
  const [sub, setsub] = useState([]);
  const [loding, setloding] = useState(false);
  const dispatch = useDispatch();
  const weekdata = userData?.userInformation?.SalaryExps[0].workingDays;
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openPdf = () => {
    if (userData?.userInformation?.cvUrl !== "") {
      setModalVisible(true);
    } else {
      Toast.show("This User have no CV");
    }
  };
  const closePdf = () => setModalVisible(false);
  const profileData = {
    image: require("../../../assets/images/man.png"),
    name: "John Doe",
    category: "Hair Specialist",
    location: "San Francisco",
    about:
      "John Doe has over 10 years of experience in hair styling and has worked with numerous celebrities. He specializes in modern techniques and ensures the best care for his clients.",
  };
  // const categoriesData = [
  //   {
  //     category: "Hairstylist",
  //     subcategories: [
  //       { id: 1, name: "Colorist" },
  //       { id: 2, name: "Stylist" },
  //       { id: 3, name: "Updo Specialist" },
  //       { id: 4, name: "Texture Specialist" },
  //       { id: 5, name: "Extensions Specialist" },
  //       { id: 6, name: "Chemical Specialist" },
  //       { id: 7, name: "Bridal Hairstylist" },
  //       { id: 8, name: "Men’s Stylist" },
  //       { id: 9, name: "Natural Hair Stylist" },
  //     ],
  //   },
  //   {
  //     category: "Barber",
  //     subcategories: [
  //       { id: 10, name: "Traditional Barber" },
  //       { id: 11, name: "Fade Specialist" },
  //       { id: 12, name: "Beard Specialist" },
  //       { id: 13, name: "Clipper Cut Specialist" },
  //       { id: 14, name: "Hair Tattoo Artist" },
  //       { id: 15, name: "Hot Towel Shave Specialist" },
  //       { id: 16, name: "Modern Barber" },
  //     ],
  //   },
  //   {
  //     category: "Tattoo Artist",
  //     subcategories: [
  //       { id: 17, name: "Black and Grey Specialist" },
  //       { id: 18, name: "Color Tattoo Artist" },
  //       { id: 19, name: "Realism Artist" },
  //       { id: 20, name: "Traditional Tattoo Artist" },
  //       { id: 21, name: "Neo-Traditional Artist" },
  //       { id: 22, name: "Japanese Tattoo Artist" },
  //       { id: 23, name: "Portrait Artist" },
  //       { id: 24, name: "Biomechanical Artist" },
  //       { id: 25, name: "Watercolor Tattoo Artist" },
  //       { id: 26, name: "Dotwork Artist" },
  //       { id: 27, name: "Geometric Tattoo Artist" },
  //       { id: 28, name: "Minimalist Tattoo Artist" },
  //     ],
  //   },
  //   {
  //     category: "Esthetician",
  //     subcategories: [
  //       { id: 29, name: "Facialist" },
  //       { id: 30, name: "Acne Specialist" },
  //       { id: 31, name: "Waxing Specialist" },
  //       { id: 32, name: "Microdermabrasion Specialist" },
  //       { id: 33, name: "Chemical Peel Specialist" },
  //       { id: 34, name: "Laser Technician" },
  //       { id: 35, name: "Anti-Aging Specialist" },
  //       { id: 36, name: "Body Treatment Specialist" },
  //       { id: 37, name: "Brow and Lash Specialist" },
  //       { id: 38, name: "Holistic Esthetician" },
  //     ],
  //   },
  //   {
  //     category: "Nail Technician",
  //     subcategories: [
  //       { id: 39, name: "Manicurist" },
  //       { id: 40, name: "Pedicure" },
  //       { id: 41, name: "Gel Nail Specialist" },
  //       { id: 42, name: "Acrylic Nail Specialist" },
  //       { id: 43, name: "Nail Art Specialist" },
  //       { id: 44, name: "Natural Nail Care Specialist" },
  //       { id: 45, name: "Spa Manicurist/Pedicurist" },
  //       { id: 46, name: "Nail Extension Specialist" },
  //     ],
  //   },
  //   {
  //     category: "Make up Artist",
  //     subcategories: [
  //       { id: 47, name: "Bridal Makeup Artist" },
  //       { id: 48, name: "Editorial Makeup Artist" },
  //       { id: 49, name: "Special Effects (SFX) Makeup Artist" },
  //       { id: 50, name: "Airbrush Makeup Artist" },
  //       { id: 51, name: "Celebrity Makeup Artist" },
  //       { id: 52, name: "Theatrical Makeup Artist" },
  //       { id: 53, name: "Film and TV Makeup Artist" },
  //       { id: 54, name: "Everyday Makeup Artist" },
  //       { id: 55, name: "Glam Makeup Artist" },
  //       { id: 56, name: "Cosmetic Tattoo Artist" },
  //     ],
  //   },
  //   {
  //     category: "Massage therapist",
  //     subcategories: [
  //       { id: 57, name: "Swedish Massage Therapist" },
  //       { id: 58, name: "Deep Tissue Massage Therapist" },
  //       { id: 59, name: "Sports Massage Therapist" },
  //       { id: 60, name: "Prenatal Massage Therapist" },
  //       { id: 61, name: "Reflexologist" },
  //       { id: 62, name: "Trigger Point Therapist" },
  //       { id: 63, name: "Hot Stone Massage Therapist" },
  //       { id: 64, name: "Aromatherapy Massage Therapist" },
  //       { id: 65, name: "Thai Massage Therapist" },
  //       { id: 66, name: "Myofascial Release Therapist" },
  //       { id: 67, name: "Lymphatic Drainage Therapist" },
  //     ],
  //   },
  //   {
  //     category: "Eyelash technician",
  //     subcategories: [
  //       { id: 68, name: "Classic Lash Technician" },
  //       { id: 69, name: "Volume Lash Technician" },
  //       { id: 70, name: "Hybrid Lash Technician" },
  //       { id: 71, name: "Lash Lift and Tint Specialist" },
  //       { id: 72, name: "Mega Volume Lash Technician" },
  //       { id: 73, name: "Lash Removal Specialist" },
  //       { id: 74, name: "Lash Health Specialist" },
  //     ],
  //   },
  //   {
  //     category: "Loctician",
  //     subcategories: [
  //       { id: 75, name: "Starter Loc Specialist" },
  //       { id: 76, name: "Maintenance Loctician" },
  //       { id: 77, name: "Interlocking Specialist" },
  //       { id: 78, name: "Loc Extensions Specialist" },
  //       { id: 79, name: "Micro Loc Specialist" },
  //     ],
  //   },
  // ];
  useEffect(() => {
    const subcategoryIds = userData.userInformation.categoriesId;
    const matchedCategories = allcat
      .map((category) => {
        const matchedSubcategories = category.subcategories.filter(
          (subcategory) => subcategoryIds.includes(subcategory.id)
        );

        if (matchedSubcategories.length > 0) {
          return {
            category: category.name,
            subcategories: matchedSubcategories,
          };
        }
        return null;
      })
      .filter(Boolean);
    setsub(matchedCategories);
  }, []);

  const [expandedCategory, setExpandedCategory] = useState(null);

  const toggleExpand = (category) => {
    if (expandedCategory === category) {
      setExpandedCategory(null);
    } else {
      setExpandedCategory(category);
    }
  };

  useEffect(() => {
    const portfoiliimgs = userData?.userInformation?.portfolio;
    const urls = portfoiliimgs.split(",");
    setUrlArray(urls);
    const images = portfoiliimgs.split(",").map((url) => ({
      uri: url.trim(),
    }));
    setvisimg(images);
  }, []);
  console.log(userData?.userInformation?.cvUrl);
  const downloadPDF = async (url) => {
    setloding(true);
    try {
      let downloadPath;

      if (Platform.OS === "android") {
        // Request write permission on Android
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
        );

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          setloding(false);
          Alert.alert(
            "Permission Denied",
            "Storage permission is required to download the file"
          );
          return;
        }

        downloadPath = `${RNFS.DownloadDirectoryPath}/cv_of_bothee_user.pdf`;
      } else if (Platform.OS === "ios") {
        // Use Document Directory Path for iOS
        downloadPath = `${RNFS.DocumentDirectoryPath}/cv_of_bothee_user.pdf`;
      }

      // Download the file
      const downloadResult = await RNFS.downloadFile({
        fromUrl: url,
        toFile: downloadPath,
      }).promise;

      console.log(downloadResult);

      if (downloadResult.statusCode === 200) {
        Toast.show("CV Download Successful");

        if (Platform.OS === "ios") {
          // Optional: Preview the downloaded file on iOS
          RNFS.stat(downloadPath).then(() => {
            console.log(downloadPath);
          });
        }
      } else {
        Toast.show("Download Failed");
      }
      setloding(false);
    } catch (error) {
      console.error(error);
      Toast.show("An error occurred while downloading the file");
      setloding(false);
    }
  };
  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back-ios" size={20} color={Colors.black} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => dispatch(userAction.updating(true))}>
          <Icon1 name="edit" size={20} color={Colors.black} />
        </TouchableOpacity>
      </View>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={
            userData?.userInformation?.profile != ""
              ? { uri: userData?.userInformation?.profile }
              : images.psp
          }
          style={styles.profileImage}
        />
        <Text style={styles.name}>{userData?.fullName}</Text>
        <Text style={styles.category}>{sub[0]?.category}</Text>
        <View style={styles.locationContainer}>
          <Icon name="location-pin" size={15} color={Colors.main} />
          <Text style={styles.location}>{userData?.userInformation.city}</Text>
        </View>
        <TouchableOpacity
          style={styles.messageButton}
          onPress={() =>
            Platform.OS == "ios"
              ? openPdf()
              : userData?.userInformation?.cvUrl == ""
              ? Toast.show("This user have no cv")
              : downloadPDF(userData?.userInformation?.cvUrl)
          }
        >
          <Text style={styles.messageText}>
            {Platform.OS == "ios" ? "View CV" : "Download CV"}
          </Text>
        </TouchableOpacity>
        {/* <Button text="Download Cv" top="2" wid="90" bor="2" btom="2" /> */}
        <Text style={styles.aboutTitle}>About</Text>
        <Text style={styles.aboutText}>{userData?.userInformation.about}</Text>
        <Text style={styles.salaryTitle}>Profession & Specialties</Text>
        <View>
          {sub.length !== 0
            ? sub.map((obj) => {
                return (
                  <View key={obj.category}>
                    {/* Main Category */}
                    <TouchableOpacity
                      onPress={() => toggleExpand(obj.category)} // Toggle on icon press
                      style={[
                        styles.ctt,
                        {
                          borderBottomWidth:
                            expandedCategory === obj.category ? 0 : 1,
                          borderBottomLeftRadius:
                            expandedCategory === obj.category ? 0 : wp(2),
                          borderBottomRightRadius:
                            expandedCategory === obj.category ? 0 : wp(2),
                        },
                      ]}
                    >
                      <Text
                        style={{
                          fontSize: 14,
                          fontFamily: fonts.regular,
                          color: Colors.black,
                        }}
                      >
                        {obj?.category}
                      </Text>
                      <Icon
                        name={
                          expandedCategory === obj.category
                            ? "keyboard-arrow-up"
                            : "keyboard-arrow-down"
                        }
                        size={24}
                        color="black"
                      />
                    </TouchableOpacity>
                    {expandedCategory === obj.category ? (
                      <View style={styles.ki}>
                        {expandedCategory === obj.category &&
                          obj.subcategories.map((sub) => (
                            <View key={sub.id} style={styles.subCategory}>
                              <Icon
                                name="check"
                                size={20}
                                color={Colors.main}
                              />
                              <Text
                                style={{
                                  fontSize: 12,
                                  fontFamily: fonts.regular,
                                  color: Colors.black,
                                  marginLeft: wp(1),
                                }}
                              >
                                {sub.name}
                              </Text>
                            </View>
                          ))}
                      </View>
                    ) : null}
                  </View>
                );
              })
            : null}
        </View>

        <Text style={styles.salaryTitle}>Desired Pay Rates</Text>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Booth rent: </Text>
            <Text
              style={[
                styles.boldText,
                { fontFamily: fonts.regular, color: Colors.temp },
              ]}
            >
              Not more than{" "}
            </Text>
            <Text style={styles.highlightText}>
              ${userData.userInformation.SalaryExps[0].boothRent} / Month
            </Text>
          </Text>
        </View>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Commission: </Text>
            <Text
              style={[
                styles.boldText,
                { fontFamily: fonts.regular, color: Colors.temp },
              ]}
            >
              Not Less than{" "}
            </Text>
            <Text style={styles.highlightText}>
              {userData.userInformation.SalaryExps[0].commission}%
            </Text>
          </Text>
        </View>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Salary: </Text>
            <Text
              style={[
                styles.boldText,
                { fontFamily: fonts.regular, color: Colors.temp },
              ]}
            >
              Not Less than{" "}
            </Text>
            <Text style={styles.highlightText}>
              ${userData.userInformation.SalaryExps[0].salary}/ Month
            </Text>
          </Text>
        </View>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Hourly </Text>
            <Text
              style={[
                styles.boldText,
                { fontFamily: fonts.regular, color: Colors.temp },
              ]}
            >
              Not Less than{" "}
            </Text>
            <Text style={styles.highlightText}>
              ${userData.userInformation.SalaryExps[0].hourly}/ Hour
            </Text>
          </Text>
        </View>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Lease Fee: </Text>
            <Text
              style={[
                styles.boldText,
                { fontFamily: fonts.regular, color: Colors.temp },
              ]}
            >
              Not more than{" "}
            </Text>
            <Text style={styles.highlightText}>
              ${userData.userInformation.SalaryExps[0].leaseFee}/Month
            </Text>
          </Text>
        </View>

        <Text style={styles.salaryTitle}>Work Availability</Text>
        <View style={styles.salaryInputContainer}>
          <View style={styles.week}>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdata?.includes("Monday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdata?.includes("Monday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                Mo
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdata?.includes("Tuesday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdata?.includes("Tuesday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                Tu
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdata?.includes("Wednesday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdata?.includes("Wednesday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                We
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdata?.includes("Thursday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdata?.includes("Thursday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                Th
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdata?.includes("Friday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdata?.includes("Friday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                Fr
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdata?.includes("Saturday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdata?.includes("Saturday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                Sa
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.weekbox,
                {
                  backgroundColor: weekdata?.includes("Sunday")
                    ? Colors.main
                    : Colors.white,
                },
              ]}
            >
              <Text
                style={[
                  styles.weektxt,
                  {
                    color: weekdata?.includes("Sunday")
                      ? Colors.white
                      : "#B6B6C2",
                  },
                ]}
              >
                Su
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.label}>Work Hours</Text>
          <View style={styles.week}>
            <View style={styles.timebox}>
              <Icon2 name="time-outline" size={20} color="black" />

              <TextInput
                style={styles.timeinupt}
                onChangeText={() => console.log("first")}
                value={
                  userData.userInformation?.SalaryExps[0].startTime
                    ? userData.userInformation?.SalaryExps[0].startTime
                    : ""
                }
                placeholder="Start Time"
                placeholderTextColor="#888"
                editable={false}
              />
            </View>
            <Text style={styles.labeltxt}>To</Text>
            <View style={styles.timebox}>
              <Icon2 name="time-outline" size={20} color="black" />

              <TextInput
                style={styles.timeinupt}
                onChangeText={() => console.log("first")}
                value={
                  userData.userInformation?.SalaryExps[0].endTime
                    ? userData.userInformation?.SalaryExps[0].endTime
                    : ""
                }
                placeholder="End Time"
                placeholderTextColor="#888"
                editable={false}
              />
            </View>
          </View>
        </View>

        <View style={[styles.header, { marginBottom: 0 }]}>
          <Text style={styles.top}>Portfolio</Text>
        </View>

        {/* <View
          style={[
            styles.header,
            {
              marginTop: 0,
              marginBottom: hp(5),
              flexWrap: "wrap",
              marginBottom: 0,
            },
          ]}
        >
          {urlArray.length > 0 ? (
            <>
              <TouchableOpacity
                style={[
                  styles.header,
                  { marginTop: hp(0), marginBottom: hp(5), flexWrap: "wrap" },
                ]}
                onPress={() => setIsVisible(true)}
              >
                {urlArray.length > 0
                  ? urlArray.map((obj, index) => {
                      return (
                        <Image
                          key={index}
                          source={{ uri: obj }}
                          style={styles.tt}
                          resizeMode="cover"
                        />
                      );
                    })
                  : null}
              </TouchableOpacity>
              <ImageView
                images={visimg}
                imageIndex={0}
                visible={visible}
                onRequestClose={() => setIsVisible(false)}
              />
            </>
          ) : null}
        </View> */}
        {urlArray?.length > 0 &&
        urlArray.filter((item) => item.trim() !== "").length !== 0 ? (
          <>
            <TouchableOpacity
              style={[
                styles.header,
                {
                  marginTop: hp(1),
                  marginBottom: hp(5),
                  flexWrap: "wrap",
                },
              ]}
              activeOpacity={0.8}
            >
              {urlArray.map((obj, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      setSelectedIndex(index); // store pressed index
                      setIsVisible(true); // open viewer
                    }}
                  >
                    <Image
                      source={{ uri: obj }}
                      style={styles.tt}
                      resizeMode="cover"
                    />
                  </TouchableOpacity>
                );
              })}
            </TouchableOpacity>

            <ImageView
              images={visimg}
              imageIndex={selectedIndex} // 👈 use the tapped index
              visible={visible}
              onRequestClose={() => setIsVisible(false)}
            />
          </>
        ) : null}
      </ScrollView>
      <Modal visible={isModalVisible} animationType="slide">
        <View style={styles.modalContainer}>
          <Pdf
            source={{ uri: userData?.userInformation?.cvUrl, cache: true }}
            style={styles.pdf}
          />
          <TouchableOpacity style={styles.close} onPress={() => closePdf()}>
            <Icon name="close" size={18} color={Colors.white} />
          </TouchableOpacity>
        </View>
      </Modal>

      <Loader status={loding} />
    </View>
  );
};
export default Proprofiledetail;
const styles = StyleSheet.create({
  close: {
    width: wp(6),
    height: wp(6),
    position: "absolute",
    borderRadius: wp(3),
    backgroundColor: "red",
    right: wp(-2),
    alignItems: "center",
    justifyContent: "center",
    top: hp(-1),
  },
  modalContainer: {
    alignSelf: "center",
    backgroundColor: "white",
    width: wp(90),
    height: hp(80),
    borderWidth: 2,
    borderColor: Colors.placeholder,
    marginTop: hp(10),
    borderRadius: wp(2),
  },
  pdf: {
    width: wp(89),
    height: hp(78),
  },
  tt: {
    width: wp(26),
    height: hp(15),
    marginRight: wp(2),
    marginBottom: hp(1),
    borderRadius: wp(2),
  },
  label: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: Colors.black,
    marginBottom: hp(1),
  },
  messageButton: {
    flexDirection: "row",
    backgroundColor: "#AF9C80",
    padding: 10,
    borderRadius: wp(2),
    width: wp(90),
    alignItems: "center",
    justifyContent: "center",
    marginTop: hp(3),
    height: hp(5.5),
  },
  messageText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: Colors.white,
    marginRight: wp(2),
  },
  week: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    // marginVertical: hp(2),
    marginBottom: hp(2),
    width: wp(90),
  },
  timebox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: "#B6B6C24D",
    justifyContent: "center",
    width: wp(40),
    height: hp(5),
    backgroundColor: Colors.white,
  },
  weekbox: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(3),
    borderWidth: 1,
    borderColor: "#B6B6C24D",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
  },
  weektxt: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: "#B6B6C2",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    width: wp(90),
    marginBottom: hp(1),
  },
  top: {
    fontSize: 16,
    color: Colors.black,
    fontFamily: fonts.semibold,
  },
  see: {
    fontSize: 12,
    color: Colors.main,
    fontFamily: fonts.regular,
  },
  root: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
  },
  textTitle: {
    color: "#282828",
    fontFamily: "Inter_500Medium",
    fontSize: 16,
  },

  textRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  textAction: {
    color: "#AF9C80",
    fontFamily: "Inter_500Medium", // Font family
    fontSize: 12, // Font size
  },
  timeinupt: {
    width: wp(31),
    height: hp(5),
    color: "#B6B6C2",
    fontSize: 12,
  },
  container: {
    flex: 1,
    backgroundColor: "#FAF8F7",
  },
  sendIcon: {
    color: "white",
    transform: [{ rotate: "315deg" }],
  },
  contentContainer: {
    alignItems: "center",
  },
  profileImage: {
    width: wp(30),
    height: wp(30),
    borderRadius: wp(15),
    borderWidth: 0.5,
    borderColor: Colors.temp,
  },
  name: {
    fontSize: 18,
    fontFamily: fonts.medium,
    marginTop: hp(1),
    color: Colors.black,
    textAlign: "center",
  },
  category: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: Colors.black,
    marginTop: hp(0.5),
    textAlign: "center",
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },
  location: {
    fontSize: 14,
    marginLeft: wp(1),
    fontFamily: fonts.regular,
    color: Colors.black,
  },

  aboutTitle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: Colors.black,
    marginTop: hp(3),
    textAlign: "left",
    alignSelf: "flex-start",
  },
  aboutText: {
    textAlign: "left",
    marginTop: hp(1),
    fontSize: 14,
    color: Colors.temp,
    alignSelf: "flex-start",
    fontFamily: fonts.regular,
  },
  salaryTitle: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: Colors.black,
    marginTop: hp(3),
    textAlign: "left",
    alignSelf: "flex-start",
  },
  salaryInputContainer: {
    alignSelf: "flex-start",
    width: "100%",
    position: "relative",
    marginTop: 10,
  },
  salaryInput: {
    fontSize: 14,
    padding: 10,
    backgroundColor: "#fff",
    minWidth: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    color: "transparent",
  },
  salaryInputOverlayText: {
    position: "absolute",
    left: 12,
    top: 12,
    fontSize: 14,
    color: "#333",
  },
  boldText: {
    color: "#AF9C80",
    fontSize: 14,
    fontFamily: fonts.semibold,
  },
  highlightText: {
    color: "#AF9C80",
    fontSize: 14,
    fontFamily: fonts.semibold,
  },
  ctt: {
    width: wp(90),
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    alignSelf: "center",
    backgroundColor: "#fff",
    minWidth: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: wp(2),
    paddingHorizontal: wp(3),
    // height: hp(6),
    paddingVertical: hp(1.3),
    marginTop: hp(1),
  },
  subCategory: {
    // Your subcategory styles here
    paddingLeft: 20,
    paddingBottom: 5,
    flexDirection: "row",
    alignItems: "center",
  },
  ki: {
    backgroundColor: "#fff",
    borderLeftWidth: 1,
    borderLeftColor: "#ccc",
    borderRightWidth: 1,
    borderRightColor: "#ccc",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    borderBottomLeftRadius: wp(2),
    borderBottomRightRadius: wp(2),
  },
});
