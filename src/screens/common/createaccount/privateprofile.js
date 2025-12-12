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
  Modal,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { useSelector } from "react-redux";
import Toast from "react-native-simple-toast";

const Privateprofile = ({ navigation, route }) => {
  const codeData = route.params?.routingData;
  const updates = useSelector((state) => state?.user?.updates);
  const userType = useSelector((state) => state?.user?.cat);
  const userData = useSelector((state) => state?.user?.userdata);
  const userInformationId = route.params?.id;
  const [modalVisible, setmodalVisible] = useState(false);
  const [no, setno] = useState(1);
  const [inputValues, setInputValues] = useState(Array(no).fill(""));
  useEffect(() => {
    setInputValues((prevValues) => {
      return Array.from({ length: no }, (_, i) => prevValues[i] || "");
    });
  }, [no]);
  console.log(inputValues.filter((item) => item !== "").length);
  const handleInputChange = (text, index) => {
    const updatedValues = [...inputValues];
    updatedValues[index] = text;
    setInputValues(updatedValues);
  };

  useEffect(() => {
    if (Object.keys(userData).length !== 0) {
      const totalnum = userData?.privateSuiteUnits?.length;
      setno(totalnum);
      const unitSizes = userData.privateSuiteUnits.map((unit) =>
        String(unit.unitSize)
      );
      setInputValues(unitSizes);
    }
  }, []);

  const validApi = () => {
    const cal = inputValues.filter((item) => item !== "").length;
    if (cal == 0) {
      Toast.show("Please enter value atleast on unit size");
      return;
    }
    if (updates == true) {
      const routingData = {
        ...codeData,
        unitSizes: inputValues,
      };
      navigation.navigate("step3", { routingData });
    } else {
      const routingData = {
        unitSizes: inputValues,
        userInformationId,
      };
      navigation.navigate("step3", { routingData });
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
              width: wp((7 / 8) * 70),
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
          ? "(7/8)"
          : userType == "salon"
          ? "(6/7)"
          : "(8/8)"}
      </Text>
      <ScrollView
        showsVerticalScrollIndicator={false}
        nestedScrollEnabled={true}
      >
        <Text style={styles.description}>
          Please Enter the Number and Size of all the Units in your Private
          Suite
        </Text>

        <TouchableOpacity
          style={styles.showbtn}
          onPress={() => setmodalVisible(!modalVisible)}
        >
          <Text style={styles.showbtntxt}>
            How many units are there in your Private Suite?
          </Text>
          <Icon name="keyboard-arrow-down" size={20} color={"black"} />
        </TouchableOpacity>
        <View
          style={{
            marginBottom: hp(3),
            height: hp(48),
          }}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            {Array.from({ length: no }).map((_, index) => (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginBottom: hp(2),
                }}
              >
                <Text style={styles.labeltxt}>Unit {index + 1} Size</Text>
                <TextInput
                  style={[styles.input, { width: wp(20) }]}
                  onChangeText={(text) => handleInputChange(text, index)}
                  value={inputValues[index] || ""}
                  placeholder="00/sq.ft"
                  placeholderTextColor="#888"
                  keyboardType="decimal-pad"
                />
              </View>
            ))}
          </ScrollView>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => validApi()}>
          <Text style={styles.buttonText}>Continue</Text>
          <Icon name="navigate-next" size={25} color="white" />
        </TouchableOpacity>
      </ScrollView>
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setmodalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={{ height: hp(29) }}
            onPress={() => setmodalVisible(false)}
          />
          <View style={styles.modalContent}>
            <ScrollView showsVerticalScrollIndicator={false}>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]?.map((id) => {
                return (
                  <TouchableOpacity
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: wp(23),
                      borderBottomWidth: 1,
                      borderBottomColor: Colors.inputback,
                      paddingBottom: hp(0.5),
                      paddingTop: hp(1),
                    }}
                    onPress={() => {
                      setmodalVisible(false), setno(id);
                    }}
                  >
                    <Text style={styles.txt3}>{id}</Text>
                    {no == id ? (
                      <Icon name="check" size={20} color={"green"} />
                    ) : null}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          <TouchableOpacity
            style={{ height: hp(80) }}
            onPress={() => setmodalVisible(false)}
          />
        </View>
      </Modal>
    </View>
  );
};

export default Privateprofile;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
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
    height: hp(0.8),
    borderRadius: wp(2),
    backgroundColor: "#5d503c",
    overflow: "hidden",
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
    marginLeft: wp(4),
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
    paddingHorizontal: wp(12),
  },
  icn: {
    width: wp(60),
    marginBottom: hp(5),
    alignSelf: "center",
  },
  label: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: Colors.black,
  },
  labeltxt: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: Colors.temp,
    marginRight: wp(3),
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
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-start",
    alignSelf: "flex-end",
  },
  modalContent: {
    height: hp("15"),
    paddingVertical: hp(1),
    backgroundColor: Colors.white,
    width: wp(30),
    marginRight: wp(5),
    borderRadius: wp(3),
    alignItems: "flex-start",
    justifyContent: "center",
    paddingLeft: wp(3),
  },
  showbtn: {
    width: wp(90),
    height: hp(6),
    borderRadius: wp(3),
    backgroundColor: Colors.white,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: wp(2),
    marginBottom: hp(3),
  },
  showbtntxt: {
    color: Colors.black,
    fontSize: 12,
    fontFamily: fonts.regular,
  },
});
