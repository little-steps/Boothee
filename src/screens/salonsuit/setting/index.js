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
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { useSelector } from "react-redux";

const Setting = ({ navigation }) => {
  const userType = useSelector((state) => state?.user?.cat);

  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  const handleLogout = () => {
    setLogoutModalVisible(false);
    navigation.navigate("signin"); // Navigate to the sign-in screen or any other appropriate screen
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
        {userType == "professional" ? null : (
          <TouchableOpacity
            style={styles.buttonMain}
            onPress={() => navigation.navigate("subscriptionplan")}
          >
            <Text style={styles.buttonTextMain}>Subscription Plans</Text>
            <Icon name="keyboard-arrow-right" size={20} color={"black"} />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={styles.buttonMain}
          onPress={() => navigation.navigate("changepass")}
        >
          <Text style={styles.buttonTextMain}>Change Password</Text>

          <Icon name="keyboard-arrow-right" size={20} color={"black"} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonMain}>
          <Text style={styles.buttonTextMain}>FAQs</Text>

          <Icon name="keyboard-arrow-right" size={20} color={"black"} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonMain}
          onPress={() => navigation.navigate("feedback")}
        >
          <Text style={styles.buttonTextMain}>Provide Feedback</Text>

          <Icon name="keyboard-arrow-right" size={20} color={"black"} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonMain}
          onPress={() => navigation.navigate("privacy")}
        >
          <Text style={styles.buttonTextMain}>Privacy Policy</Text>

          <Icon name="keyboard-arrow-right" size={20} color={"black"} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buttonMain}
          onPress={() => navigation.navigate("privacy")}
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

      {/* Delete Account Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={deleteModalVisible}
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View style={styles.modalOverlayCentered}>
          <View style={styles.modalViewCentered}>
            <Text style={styles.modalText}>
              Are you sure you want to delete your account?
            </Text>
            <TouchableOpacity
              style={styles.buttonFullWidth}
              onPress={() => setDeleteModalVisible(false)}
              activeOpacity={0.6}
            >
              <Text style={styles.textStyleFullWidth}>Confirm</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.buttonFullWidth, styles.buttonDividerTop]}
              onPress={() => setDeleteModalVisible(false)}
              activeOpacity={0.6}
            >
              <Text style={styles.textStyleFullWidth}>Cancel</Text>
            </TouchableOpacity>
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
            <Text style={styles.modalTitle}>Logout Confirmation</Text>
            <Text style={styles.modalText}>
              Are you sure you want to log out?
            </Text>
            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={styles.buttonLarge}
                onPress={handleLogout}
              >
                <Text style={styles.textStyleLarge}>Confirm</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.buttonLarge}
                onPress={() => setLogoutModalVisible(false)}
              >
                <Text style={styles.textStyleLarge}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    // fontSize: rf(2.5),
    fontWeight: "bold",
    color: "red",
    marginBottom: hp("2%"),
  },
  modalButtonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  buttonLarge: {
    backgroundColor: "#4CAF50",
    padding: wp("4%"),
    borderRadius: 20,
    width: wp("40%"),
    marginVertical: hp("1%"),
  },
  textStyleLarge: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
    // fontSize: rf(2.2)
  },
});
