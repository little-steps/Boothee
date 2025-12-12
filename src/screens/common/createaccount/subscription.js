import React, { useContext, useEffect, useState } from "react";
import {
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Text,
  View,
  Platform,
  Alert,
  Modal,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon1 from "react-native-vector-icons/Entypo";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import Icon3 from "react-native-vector-icons/Ionicons";
import { useSelector, useDispatch } from "react-redux";
import { userAction } from "../../../component/redux/userdata";
import { GetUserDetailsApi, SubcriptionAPI } from "../../../apis";
import {
  requestSubscription,
  getSubscriptions,
  initConnection,
  endConnection,
  getProducts,
  setup,
  useIAP,
} from "react-native-iap";
import Toast from "react-native-simple-toast";
import moment from "moment";
import Loader from "../../../component/loader";
setup({ storekitMode: "STOREKIT2_MODE" });
const Subscription = ({ navigation, route }) => {
  const currentDate = moment().utc().format("YYYY-MM-DDTHH:mm:ss[Z]");
  const oneMonthLater = moment()
    .add(1, "month")
    .utc()
    .format("YYYY-MM-DDTHH:mm:ss[Z]");
  const oneYearLater = moment()
    .add(1, "year")
    .utc()
    .format("YYYY-MM-DDTHH:mm:ss[Z]");
  const userInformationId = route.params;
  const dispatch = useDispatch();
  const userType = useSelector((state) => state?.user?.cat);
  const temptoken = useSelector((state) => state?.user?.tempauth);
  const [modalview, setmodalview] = useState(false);
  const [radio, setradio] = useState("");
  const [loding, setloding] = useState(false);
  const [offerToken, setofferToken] = useState("");

  const getuser = async (token) => {
    try {
      const res = await GetUserDetailsApi({ token });
      setloding(false);
      const data = res.data;
      dispatch(userAction.userdata(data));
      dispatch(userAction.userauth(token));
    } catch (error) {
      setloding(false);
      console.log("_____error in GetUserDetailsApi Api______", error);
      console.log("Error stack:", error?.stack);
    }
  };
  // -----------------------------------------------
  const [products, setProducts] = useState([]);
  const subSkus = ["boothee_100_2", "boothee_100_3"];
  const items = Platform.select({
    ios: subSkus,
    android: ["boothe_100_5", "boothe_100_6"],
  });
  useEffect(() => {
    const initIAP = async () => {
      try {
        await initConnection()
          .catch((err) => {
            console.log(err, "ddsdd");
          })
          .then(async () => {
            await getSubscriptions({
              skus: items,
            })
              .catch((err) => {
                console.log(err);
              })
              .then((data) => {
                // console.log("data777777", JSON.stringify(data));
                setProducts(data);
              });
          });
      } catch (error) {
        console.warn("IAP error", error);
      }
    };

    initIAP();
    return () => {
      endConnection();
      console.log("first");
    };
  }, []);

  const handlePurchase = async (productId, token) => {
    setmodalview(false);
    setloding(true);
    try {
      if (Platform.OS === "ios") {
        await requestSubscription({
          sku: productId,
        })
          .then((data) => {
            if (radio == "boothee_100_2") {
              const data = {
                name: "Monthly",
                start: currentDate,
                expiry: oneMonthLater,
                price: "19.99",
                userId: userdata?.userId,
              };
              SubcriptionAPI({ token, data })
                .then((res) => {
                  setloding(false);
                  console.log("opopop", res);
                  getuser(temptoken);
                })
                .catch((error) => {
                  setloding(false);
                  getuser(temptoken);
                  console.log("_____subcriotion api______", error);
                });
            } else {
              const data = {
                name: "Yearly",
                start: currentDate,
                expiry: oneYearLater,
                price: "99.99",
                userId: userdata?.userId,
              };
              SubcriptionAPI({ token, data })
                .then((res) => {
                  setloding(false);
                  console.log("opopop", res);
                  getuser(temptoken);
                })
                .catch((error) => {
                  setloding(false);
                  getuser(temptoken);
                  console.log("_____subcriotion api______", error);
                });
            }
          })
          .catch((err) => {
            setloding(false);
            console.log("::::", err);
            Toast.show("Purchase failed");
            getuser(temptoken);
          });
      } else {
        await requestSubscription({
          sku: productId,
          ...(offerToken && {
            subscriptionOffers: [{ sku: productId, offerToken }],
          }),
        })
          .then((data) => {
            if (radio == "boothee_100_5") {
              const data = {
                name: "Monthly",
                start: currentDate,
                expiry: oneMonthLater,
                price: "19.99",
                userId: userdata?.userId,
              };
              SubcriptionAPI({ token, data })
                .then((res) => {
                  setloding(false);
                  console.log("opopop", res);
                  getuser(temptoken);
                })
                .catch((error) => {
                  setloding(false);
                  getuser(temptoken);
                  console.log("_____subcriotion api______", error);
                });
            } else {
              const data = {
                name: "Yearly",
                start: currentDate,
                expiry: oneYearLater,
                price: "99.99",
                userId: userdata?.userId,
              };
              SubcriptionAPI({ token, data })
                .then((res) => {
                  setloding(false);
                  console.log("opopop", res);
                  getuser(temptoken);
                })
                .catch((error) => {
                  setloding(false);
                  getuser(temptoken);
                  console.log("_____subcriotion api______", error);
                });
            }
          })
          .catch((err) => {
            setloding(false);
            console.log("::::", err);
            Toast.show("Purchase failed");
            getuser(temptoken);
          });
      }
    } catch (error) {
      console.log(")))))", error);
      setloding(false);
      Toast.show("Purchasde failed");
      getuser(temptoken);
    }
  };

  // -----------------------------------------------
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View style={styles.header}>
        {/* <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity> */}
        <Text style={styles.headerTitle}>Subscriptions</Text>
        {/* <View style={{ width: 24 }} /> */}
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.box}>
          <Text style={styles.start}>Start</Text>
          <Text style={styles.free}>Free</Text>

          <View style={styles.line} />
          <Text style={styles.txt}>
            Make a Boothee business card to find your ideal team member.
          </Text>
          <View style={styles.head}>
            <Icon1 name="dot-single" size={24} color="#000" />

            <Text style={styles.txt}>Make a profile with a portfolio</Text>
          </View>
          <View style={styles.head}>
            <Icon1 name="dot-single" size={24} color="#000" />

            <Text style={styles.txt}>See Limited number of matches</Text>
          </View>
          <View style={{ alignSelf: "center" }}>
            <Button
              text="Try For Free"
              top="5"
              bor="2"
              wid="82"
              mov={() => getuser(temptoken)}
            />
          </View>
        </View>
        <View style={styles.box}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flexDirection: "column" }}>
              <Text style={styles.start}>Grow</Text>
              <Text style={styles.free}>Monthly/Yearly</Text>
            </View>
            {/* <View
              style={{
                backgroundColor: "#F5F2EF",
                width: wp(30),
                height: hp(5),
                alignItems: "center",
                justifyContent: "center",
                borderRadius: wp(2),
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  color: Colors.main,
                  fontFamily: fonts.medium,
                }}
              >
                Auto renewal
              </Text>
            </View> */}
          </View>

          <View style={styles.line} />
          <Text style={styles.txt}>
            Make a Boothee business card to find your ideal team member.
          </Text>
          <View style={styles.head}>
            <Icon1 name="dot-single" size={24} color="#000" />

            <Text style={styles.txt}>Boothee PRO</Text>
          </View>
          <View style={styles.head}>
            <Icon1 name="dot-single" size={24} color="#000" />

            <Text style={styles.txt}>
              See full profiles including portfolio
            </Text>
          </View>
          <View style={styles.head}>
            <Icon1 name="dot-single" size={24} color="#000" />

            <Text style={styles.txt}>All matches are available</Text>
          </View>
          <View style={styles.head}>
            <Icon1 name="dot-single" size={24} color="#000" />

            <Text style={styles.txt}>$20 off yearly subscription</Text>
          </View>
          <View style={{ alignSelf: "center" }}>
            <Button
              text="Try Today"
              top="5"
              bor="2"
              wid="82"
              mov={() => setmodalview(true)}
            />
          </View>
        </View>
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalview}
        onRequestClose={() => setmodalview(false)}
      >
        <View style={styles.modalOverlayCentered}>
          <View style={styles.modalViewCentered}>
            <View style={styles.radibew}>
              {products?.map((obj, index) => (
                <TouchableOpacity
                  style={styles.radibews}
                  onPress={() => {
                    setradio(obj?.productId);
                    if (Platform.OS !== "ios") {
                      setofferToken(
                        obj?.subscriptionOfferDetails[0]?.offerToken
                      );
                    }
                  }}
                  key={index}
                >
                  <View>
                    <Icon3
                      name={
                        radio == obj?.productId
                          ? "radio-button-on"
                          : "radio-button-off"
                      }
                      size={18}
                      color={Colors.main}
                    />
                  </View>

                  <Text style={styles.txt1}>
                    {obj?.productId == "boothee_100_2" ||
                    obj?.productId == "boothe_100_5"
                      ? "Monthly"
                      : "Yearly"}
                  </Text>
                  <Text style={styles.txt2}>
                    {obj?.productId == "boothee_100_2" ||
                    obj?.productId == "boothe_100_5"
                      ? "$9.99"
                      : "$99.99"}
                  </Text>
                </TouchableOpacity>
              ))}

              {/* <TouchableOpacity
                style={styles.radibews}
                onPress={() => setradio("yes")}
              >
                <View>
                  <Icon3
                    name={
                      radio == "yes" ? "radio-button-on" : "radio-button-off"
                    }
                    size={18}
                    color={Colors.main}
                  />
                </View>

                <Text style={styles.txt1}>Yearly </Text>
                <Text style={styles.txt2}>{products[0]?.price}</Text>
              </TouchableOpacity> */}
            </View>
            <View style={styles.vw}>
              <TouchableOpacity
                style={[
                  styles.buttonFullWidth,
                  { backgroundColor: Colors.white },
                ]}
                onPress={() => {
                  setmodalview(false);
                }}
                activeOpacity={0.6}
              >
                <Text
                  style={[styles.textStyleFullWidth, { color: Colors.black }]}
                >
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.buttonFullWidth, styles.buttonDividerTop]}
                onPress={() => {
                  radio !== ""
                    ? handlePurchase(radio, temptoken)
                    : Toast.show("Please select atleast one Subscription");
                }}
                activeOpacity={0.6}
              >
                <Text style={styles.textStyleFullWidth}>Buy Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <Loader status={loding} />
    </View>
  );
};

export default Subscription;

const styles = StyleSheet.create({
  modalOverlayCentered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  buttonFullWidth: {
    width: wp(25),
    height: hp(4.5),
    backgroundColor: Colors.main,
    borderRadius: wp(2),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: Colors.main,
  },
  radibew: {
    flexDirection: "column",
    alignItems: "flex-start",
    width: wp(70),
  },
  radibews: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomColor: Colors.placeholder,
    borderBottomWidth: 0.5,
    paddingBottom: hp(1),
    marginTop: hp(1.5),
    width: wp(70),
  },

  textStyleFullWidth: {
    color: Colors.white,
    fontSize: 12,
    fontFamily: fonts.regular,
    letterSpacing: 1,
  },
  vw: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: wp(60),
    marginTop: hp(4),
  },
  modalViewCentered: {
    backgroundColor: "white",
    borderRadius: wp(3),
    padding: wp("5%"),
    alignItems: "center",
    width: wp("75%"),
  },
  modalText: {
    marginBottom: hp("2%"),
    textAlign: "center",
    // fontSize: rf(2),
    color: "#333",
  },

  container: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
  },
  head: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp(0.2),
  },
  header: {
    alignItems: "center",
    width: "100%",
    paddingBottom: hp("2%"),
    marginBottom: hp(2),
  },
  headerTitle: {
    textAlign: "center",
    color: Colors.black,
    fontFamily: fonts.medium,
    fontSize: 18,
  },
  box: {
    width: wp(90),
    backgroundColor: Colors.white,
    borderRadius: wp(3),
    paddingHorizontal: wp(3),
    paddingVertical: hp(2),
    marginBottom: hp(2),
  },
  start: {
    color: Colors.black,
    fontFamily: fonts.medium,
    fontSize: 18,
  },
  free: {
    color: Colors.main,
    fontFamily: fonts.regular,
    fontSize: 24,
  },
  txt: {
    color: Colors.temp,
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: hp(3),
  },
  line: {
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.temp,
    marginVertical: hp(1),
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
  txt1: {
    color: Colors.black,
    fontFamily: fonts.medium,
    fontSize: 14,
    marginLeft: wp(3),
    width: wp(20),
  },
  txt2: {
    color: Colors.black,
    fontFamily: fonts.regular,
    fontSize: 14,
    marginLeft: wp(2),
  },
});
