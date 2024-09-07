import {
  StyleSheet,
  StatusBar,
  Text,
  View,
  TouchableOpacity,
  Image,
  TextInput,
  FlatList,
  Modal,
} from "react-native";
import React, { useState, useRef, useContext } from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon1 from "react-native-vector-icons/MaterialCommunityIcons";
import Icon2 from "react-native-vector-icons/Feather";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import RBSheet from "react-native-raw-bottom-sheet";
import Button from "../../../component/button";
import DateTimePicker from "react-native-modal-datetime-picker";
import { useSelector } from "react-redux";

const Mesg = ({ navigation }) => {
  const userType = useSelector((state) => state?.user?.cat);

  const [dateset, setdateset] = useState(false);
  const [dat, setdat] = useState("");
  const [timeset, settimeset] = useState(false);
  const [time, settime] = useState("");
  const [txt, settxt] = useState("");
  const [password, setpassword] = useState("");
  const refRBSheet = useRef();
  const [modalVisible, setmodalVisible] = useState(false);
  const renderItem = () => (
    <>
      <View style={styles.flatview}>
        <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
          <Image
            source={images.man}
            resizeMode="cover"
            style={{ width: wp(9), height: wp(9), marginRight: wp(2) }}
          />
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              width: wp(78),
              backgroundColor: "#c8baa573",
              //   height: hp(9),
              paddingVertical: hp(1.5),
              paddingHorizontal: wp(3),
              justifyContent: "space-between",
              borderBottomLeftRadius: wp(5),
              borderBottomRightRadius: wp(5),
              borderTopRightRadius: wp(5),
            }}
          >
            <Text style={styles.mesg}>Yes, I have experience.</Text>
            <Text style={styles.mesg2}>18:16</Text>
          </View>
        </View>
      </View>
      <View style={styles.flatview}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            width: wp(78),
            backgroundColor: "#524532",
            paddingVertical: hp(1.5),
            paddingHorizontal: wp(3),
            justifyContent: "space-between",
            borderBottomLeftRadius: wp(5),
            borderTopRightRadius: wp(5),
            borderTopLeftRadius: wp(5),
            marginBottom: hp(2),
            alignSelf: "flex-end",
          }}
        >
          <Text style={[styles.mesg, { color: Colors.white }]}>
            Have you done this type of work before?
          </Text>
          <Text style={styles.mesg2}>18:16</Text>
        </View>
      </View>
    </>
  );

  const showDatePicker = () => {
    setdateset(true);
  };

  const hideDatePicker = () => {
    setdateset(false);
  };

  const handleConfirm = (date) => {
    console.log("A date has been picked: ", date);
    setdat(date);
    hideDatePicker();
  };

  // -------------2nd date--------

  const showtime = () => {
    settimeset(true);
  };

  const hideDatePickersecond = () => {
    settimeset(false);
  };

  const handleConfirmsecond = (date) => {
    console.log("A date has been picked: ", date);
    settime(date);
    hideDatePickersecond();
  };

  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor={Colors.white}
        translucent
        barStyle="dark-content"
      />
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back-ios" size={20} color="#000" />
          </TouchableOpacity>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginLeft: wp(5),
            }}
          >
            <Image source={images.man} resizeMode="cover" style={styles.img} />
            <View
              style={{
                flexDirection: "column",
                alignItems: "flex-start",
                marginLeft: wp(2),
              }}
            >
              <Text style={styles.txt}>Aliay Lane</Text>
            </View>
          </View>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Icon2
            name="phone"
            size={20}
            color={Colors.black}
            style={{ marginRight: wp(2) }}
          />
          <TouchableOpacity onPress={() => setmodalVisible(true)}>
            <Icon1 name="dots-vertical" size={25} color={Colors.black} />
          </TouchableOpacity>
        </View>
      </View>
      <View style={{ flex: 1, marginBottom: hp(1), paddingHorizontal: wp(5) }}>
        <FlatList data={[1]} renderItem={renderItem} inverted />
      </View>
      <View
        style={{
          height: hp(8),
          backgroundColor: "white",
          width: wp(90),
          alignSelf: "center",
          justifyContent: "space-between",
          flexDirection: "row",
        }}
      >
        <View
          style={{
            width: wp(75),
            backgroundColor: "white",
            borderWidth: 0.5,
            borderColor: "#B6B6C2",
            borderRadius: wp(2),
            height: hp(6),
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: wp(2),
          }}
        >
          <TextInput
            style={styles.input}
            onChangeText={settxt}
            value={txt}
            placeholder="Type your message..."
            keyboardType="url"
            autoCapitalize="none"
            placeholderTextColor="#888"
          />
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            {/* <Icon2 name="mic" size={20} color="#B6B6C2" /> */}
            <Icon name="attach-file" size={20} color="#B6B6C2" />
          </View>
        </View>
        <Image source={images.go} resizeMode="cover" style={styles.img} />
      </View>
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setmodalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={{ flexDirection: "column", alignItems: "flex-start" }}>
              {userType == "professional" ? null : (
                <TouchableOpacity
                  onPress={() => {
                    setmodalVisible(false),
                      setTimeout(() => {
                        refRBSheet.current.open();
                      }, 500);
                  }}
                >
                  <Text style={styles.modaltxt}>Setup Interview</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity>
                <Text style={styles.modaltxt}>Report User</Text>
              </TouchableOpacity>
              <TouchableOpacity>
                <Text style={styles.modaltxt}>Block User</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={{ height: hp(80) }}
            onPress={() => setmodalVisible(false)}
          ></TouchableOpacity>
        </View>
      </Modal>
      <RBSheet
        ref={refRBSheet}
        useNativeDriver={false}
        draggable={true}
        dragOnContent={true}
        height={hp(58)}
        customStyles={{
          container: {
            backgroundColor: "#FAF8F7",
          },
          wrapper: {
            backgroundColor: "#000000ab",
          },
          draggableIcon: {
            backgroundColor: "#7F7F7F4D",
            width: wp(30),
          },
        }}
        customModalProps={{
          animationType: "slide",
          statusBarTranslucent: true,
        }}
        customAvoidingViewProps={{
          enabled: false,
        }}
      >
        <View style={styles.mainbottom}>
          <Text style={styles.sheettitle}>Interview Offer</Text>
          <Text style={[styles.labelnet, { marginTop: hp(2) }]}>
            Description
          </Text>
          <View
            style={[
              styles.inputContainer,
              { width: wp(90), height: hp(15), marginTop: hp(1) },
            ]}
          >
            <TextInput
              style={[
                styles.input2,
                {
                  height: hp(15),
                  textAlignVertical: "top",
                  paddingVertical: hp(1),
                },
              ]}
              onChangeText={() => console.log("first")}
              value={password}
              placeholder="Enter interview description(50 words max)"
              placeholderTextColor="#B6B6C2"
            />
          </View>
          <Text style={[styles.labelnet, { marginTop: hp(1) }]}>Date</Text>
          <TouchableOpacity
            style={[styles.inputContainer, { width: wp(90), marginTop: hp(1) }]}
            onPress={() => setdateset(true)}
          >
            <TextInput
              style={styles.input2}
              onChangeText={() => console.log("first")}
              value={password}
              placeholder="26 Jan, 2022"
              placeholderTextColor="#B6B6C2"
              editable={false}
            />
          </TouchableOpacity>
          <Text style={[styles.labelnet, { marginTop: hp(1) }]}>Time</Text>
          <TouchableOpacity
            style={[styles.inputContainer, { width: wp(90), marginTop: hp(1) }]}
            onPress={() => settimeset(true)}
          >
            <TextInput
              style={styles.input2}
              onChangeText={() => console.log("first")}
              value={password}
              placeholder="06:00 PM"
              placeholderTextColor="#B6B6C2"
              editable={false}
            />
          </TouchableOpacity>

          <Button
            text="Send Interview Invite"
            top="2"
            mov={() => refRBSheet.current.close()}
          />
        </View>
      </RBSheet>
      <DateTimePicker
        isVisible={dateset}
        mode="date"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
      <DateTimePicker
        isVisible={timeset}
        mode="time"
        onConfirm={handleConfirm}
        onCancel={hideDatePicker}
      />
    </View>
  );
};

export default Mesg;

const styles = StyleSheet.create({
  input: {
    width: wp(60),
  },
  mainbottom: {
    flex: 1,
    backgroundColor: "#FAF8F7",
    paddingHorizontal: wp(5),
  },
  labelnet: {
    fontSize: 14,
    color: Colors.black,
    fontFamily: fonts.regular,
  },
  sheettitle: {
    fontSize: 16,
    textAlign: "center",
    color: Colors.black,
    fontFamily: fonts.semibold,
  },
  input2: {
    flex: 1,
    fontSize: 14,
  },
  mesg: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: Colors.black,
    width: wp(60),
  },
  mesg2: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: Colors.temp,
  },
  root: {
    flex: 1,
    backgroundColor: "#FAF8F7",
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
  },
  inputContainer: {
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    width: wp("75%"),
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: wp(2),
    borderRadius: wp(3),
    height: hp(6),
  },
  header: {
    width: wp(100),
    height: hp(10),
    backgroundColor: Colors.white,
    borderRadius: wp(7),
    paddingHorizontal: wp(5),
    paddingTop: hp(1),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  img: {
    width: wp(11),
    height: wp(11),
  },
  txt: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: Colors.black,
  },
  txt1: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: Colors.temp,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-start",
    alignSelf: "flex-end",
  },
  modalContent: {
    // height: hp('12'),
    backgroundColor: Colors.white,
    width: wp(35),
    borderRadius: wp(3),
    alignItems: "flex-start",
    justifyContent: "center",
    paddingLeft: wp(3),
    marginTop: hp(6.5),
    elevation: 4,
    paddingTop: hp(1.5),
    right: wp(9.5),
  },
  modaltxt: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: Colors.black,
    marginBottom: hp(1.5),
  },
});
