import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  StatusBar,
  Platform,
  ScrollView,
  Linking,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { useSelector, useDispatch } from "react-redux";
import { userAction } from "../../../component/redux/userdata";
import Loader from "../../../component/loader";
import { DeleteAccountApi } from "../../../apis";
const Setting = ({ navigation }) => {
  const dispatch = useDispatch();
  const userType = useSelector((state) => state?.user?.cat);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const token = useSelector((state) => state?.user?.auth);
  const [loding, setloding] = useState(false);
  const handleLogout = () => {
    setLogoutModalVisible(false);
    dispatch(userAction.userauth(""));
    dispatch(userAction.tempauth(""));
    dispatch(userAction.userdata({}));
  };
  const deleteApi = (token) => {
    setDeleteModalVisible(false);
    setloding(true);
    DeleteAccountApi({ token })
      .then((res) => {
        if (res.status == 200) {
          setloding(false);
          dispatch(userAction.onboarding(false)),
            dispatch(userAction.catagory(""));
          dispatch(userAction.userauth(""));
          dispatch(userAction.userdata({}));
          dispatch(userAction.tempauth(""));
        }
      })
      .catch((error) => {
        setloding(false);
        // console.log("_____error in Login Api______", error);
      });
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <Text style={styles.header}>Settings</Text>
      <ScrollView
        style={styles.buttonContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* {userType == "professional" ? null : (
          <TouchableOpacity
            style={styles.buttonMain}
            onPress={() => navigation.navigate("subscriptionplan")}
          >
            <Text style={styles.buttonTextMain}>Subscription Plans</Text>
            <Icon name="keyboard-arrow-right" size={20} color={"black"} />
          </TouchableOpacity>
        )} */}
        <TouchableOpacity
          style={styles.buttonMain}
          onPress={() => navigation.navigate("changepass")}
        >
          <Text style={styles.buttonTextMain}>Change Password</Text>

          <Icon name="keyboard-arrow-right" size={20} color={"black"} />
        </TouchableOpacity>
        {/* <TouchableOpacity style={styles.buttonMain}>
          <Text style={styles.buttonTextMain}>FAQs</Text>

          <Icon name="keyboard-arrow-right" size={20} color={"black"} />
        </TouchableOpacity> */}

        <TouchableOpacity
          style={styles.buttonMain}
          onPress={() => navigation.navigate("feedback")}
        >
          <Text style={styles.buttonTextMain}>Provide Feedback</Text>

          <Icon name="keyboard-arrow-right" size={20} color={"black"} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonMain}
          onPress={() => navigation.navigate("aboutapp")}
        >
          <Text style={styles.buttonTextMain}>About Us</Text>

          <Icon name="keyboard-arrow-right" size={20} color={"black"} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonMain}
          onPress={() =>
            Linking.openURL("https://www.bootheesalon.com/privacy-policy")
          }
        >
          <Text style={styles.buttonTextMain}>Privacy Policy</Text>

          <Icon name="keyboard-arrow-right" size={20} color={"black"} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonMain}
          onPress={() =>
            Linking.openURL("https://bootheesalon.com/terms-and-conditions")
          }
        >
          <Text style={styles.buttonTextMain}>Terms & Conditions</Text>

          <Icon name="keyboard-arrow-right" size={20} color={"black"} />
        </TouchableOpacity>
        <View
          style={{
            borderBottomWidth: 0.5,
            borderBottomColor: "grey",
            marginTop: hp(2),
            width: wp(80),
            alignSelf: "center",
          }}
        />
        <TouchableOpacity
          style={[styles.button, { marginTop: hp(5) }]}
          onPress={() => setDeleteModalVisible(true)}
        >
          <Icon name="delete" size={20} color={"red"} />
          <Text style={styles.buttonText}>Delete Account</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => setLogoutModalVisible(true)}
        >
          <Icon name="logout" size={20} color={"black"} />
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={deleteModalVisible}
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View style={styles.modalOverlayBottom}>
          <View style={styles.modalViewBottom}>
            <Text style={styles.modalTitle}>Delete Account</Text>
            <Text style={styles.modalText}>
              Are you sure you want to delete your account?
            </Text>
            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={[styles.buttonLarge, { backgroundColor: Colors.white }]}
                onPress={() => setDeleteModalVisible(false)}
              >
                <Text style={[styles.textStyleLarge, { color: "black" }]}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.buttonLarge}
                onPress={() => deleteApi(token)}
              >
                <Text style={styles.textStyleLarge}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Logout Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={logoutModalVisible}
        onRequestClose={() => setLogoutModalVisible(false)}
      >
        <View style={styles.modalOverlayBottom}>
          <View style={styles.modalViewBottom}>
            <Text style={styles.modalTitle}>Logout</Text>
            <Text style={styles.modalText}>
              Are you sure you want to log out?
            </Text>
            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={[styles.buttonLarge, { backgroundColor: Colors.white }]}
                onPress={() => setLogoutModalVisible(false)}
              >
                <Text style={[styles.textStyleLarge, { color: "black" }]}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.buttonLarge}
                onPress={handleLogout}
              >
                <Text style={styles.textStyleLarge}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      <Loader status={loding} />
    </View>
  );
};

export default Setting;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF8F7",
    alignItems: "center",
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
    paddingHorizontal: wp(5),
  },
  header: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    textAlign: "center",
    color: Colors.black,
    marginBottom: hp(4),
  },
  buttonContainer: {
    // paddingHorizontal: wp('2.5%'),
  },
  buttonMain: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: wp("2.5%"),
    width: wp("90%"),
    // padding: 10,
    marginBottom: hp("2"),
    paddingHorizontal: wp(3),
    height: hp(7),
    elevation: 5,
  },
  buttonTextMain: {
    fontSize: 14,
    color: Colors.temp,
    fontFamily: fonts.medium,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: wp("2.5%"),
    width: wp("90%"),
    padding: 10,
    marginBottom: hp("1%"),
  },
  buttonText: {
    fontSize: 14,
    color: Colors.temp,
    fontFamily: fonts.regular,
    marginLeft: wp("2%"),
  },
  modalOverlayCentered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  modalViewCentered: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: wp("5%"),
    alignItems: "center",
    width: wp("80%"),
  },
  modalText: {
    marginBottom: hp("2%"),
    textAlign: "center",
    // fontSize: rf(2),
    color: "#333",
  },
  buttonFullWidth: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 0,
    borderTopWidth: 1,
    borderColor: "#ccc",
    width: "100%",
    marginTop: hp("2%"),
  },
  buttonDividerTop: {
    borderTopColor: "#ccc",
    borderTopWidth: 1,
  },
  textStyleFullWidth: {
    color: "#333",
    fontWeight: "bold",
    textAlign: "center",
    // fontSize: rf(2)
  },
  modalOverlayBottom: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  modalViewBottom: {
    backgroundColor: "white",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: wp("5%"),
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: fonts.semibold,
    color: "red",
    marginBottom: hp("2%"),
    letterSpacing: 1,
  },
  modalButtonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  buttonLarge: {
    backgroundColor: Colors.main,
    borderRadius: 20,
    width: wp("40"),
    height: hp(5),
    marginVertical: hp("1%"),
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: Colors.main,
  },
  textStyleLarge: {
    fontSize: 14,
    fontWeight: fonts.semibold,
    color: "#fff",
    letterSpacing: 1,
  },
});
