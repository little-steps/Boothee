import React, { useState } from "react";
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
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon2 from "react-native-vector-icons/Ionicons";
import Icon1 from "react-native-vector-icons/Feather";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import DateTimePicker from "react-native-modal-datetime-picker";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import moment from "moment";
import { useSelector } from "react-redux";

const Editsalonprofile = ({ navigation }) => {
  const userType = useSelector((state) => state?.user?.cat);

  const profileData = {
    image: require("../../../assets/images/man.png"),
    name: "John Doe",
    category: "Hair Specialist",
    location: "San Francisco",
    about:
      "John Doe has over 10 years of experience in hair styling and has worked with numerous celebrities. He specializes in modern techniques and ensures the best care for his clients.",
  };
  const [startTime, setStartTimeState] = useState("");
  const [endTime, setEndTimeState] = useState("");
  const [start, setstart] = useState(false);
  const [end, setend] = useState(false);
  const hidestartPicker = () => {
    setstart(false);
  };

  const handlestart = (date) => {
    const time = moment(date).utc().format("HH:mm");

    setStartTimeState(time);
    hidestartPicker();
  };

  // ---------

  const hideendPicker = () => {
    setend(false);
  };

  const handleend = (date) => {
    const time = moment(date).utc().format("HH:mm");

    setEndTimeState(time);
    hideendPicker();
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
        <TouchableOpacity onPress={() => navigation.navigate("editprofile")}>
          <Icon1 name="edit" size={20} color={Colors.black} />
        </TouchableOpacity>
      </View>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ alignSelf: "center" }}>
          <Image source={images.salon} style={styles.profileImage} />
          <TouchableOpacity
            style={{
              width: wp(7),
              height: wp(7),
              backgroundColor: Colors.main,
              borderRadius: wp(5),
              alignItems: "center",
              justifyContent: "center",
              elevation: 3,
              position: "absolute",
              right: wp(3),
              bottom: hp(-0.1),
            }}
          >
            <Icon1 name="edit" size={13} color={Colors.white} />
          </TouchableOpacity>
        </View>
        <Text style={styles.name}>{profileData.name}</Text>

        <View style={styles.locationContainer}>
          <Icon name="location-pin" size={15} color={Colors.main} />
          <Text style={styles.location}>{profileData.location}</Text>
          <TouchableOpacity style={{ marginLeft: wp(2) }}>
            <Icon1 name="edit" size={17} color={Colors.black} />
          </TouchableOpacity>
        </View>

        <View style={styles.set}>
          <Text style={[styles.salaryTitle, { marginTop: hp(3) }]}>About</Text>
          <TouchableOpacity>
            <Icon1 name="edit" size={17} color={Colors.black} />
          </TouchableOpacity>
        </View>
        <Text style={styles.aboutText}>{profileData.about}</Text>
        <View style={styles.set}>
          <Text style={[styles.salaryTitle, { marginTop: hp(3) }]}>
            Positions Available
          </Text>
          <TouchableOpacity>
            <Icon1 name="edit" size={17} color={Colors.black} />
          </TouchableOpacity>
        </View>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Brow Artist</Text>
          </Text>
        </View>

        <View style={styles.set}>
          <Text style={[styles.salaryTitle, { marginTop: hp(3) }]}>
            All services we offer
          </Text>
          <TouchableOpacity>
            <Icon1 name="edit" size={17} color={Colors.black} />
          </TouchableOpacity>
        </View>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Brow Artist</Text>
          </Text>
        </View>

        <View style={styles.set}>
          <Text style={[styles.salaryTitle, { marginTop: hp(3) }]}>
            Pay Rates
          </Text>
          <TouchableOpacity>
            <Icon1 name="edit" size={17} color={Colors.black} />
          </TouchableOpacity>
        </View>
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
            <Text style={styles.highlightText}>$200 / month</Text>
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
            <Text style={styles.highlightText}>50%</Text>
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
            <Text style={styles.highlightText}>$40,000/year</Text>
          </Text>
        </View>
        <View style={styles.salaryInputContainer}>
          <TextInput style={styles.salaryInput} editable={false} value="" />
          <Text style={styles.salaryInputOverlayText}>
            <Text style={styles.boldText}>Booth Rent: </Text>
            <Text
              style={[
                styles.boldText,
                { fontFamily: fonts.regular, color: Colors.temp },
              ]}
            >
              Not Less than{" "}
            </Text>
            <Text style={styles.highlightText}>$50/hour</Text>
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
            <Text style={styles.highlightText}>$300/Month</Text>
          </Text>
        </View>

        <View style={styles.set}>
          <Text style={[styles.salaryTitle, { marginTop: hp(2) }]}>
            Operational Days
          </Text>
          <TouchableOpacity>
            <Icon1 name="edit" size={17} color={Colors.black} />
          </TouchableOpacity>
        </View>
        <View style={styles.salaryInputContainer}>
          <View style={styles.week}>
            <TouchableOpacity style={styles.weekbox}>
              <Text style={styles.weektxt}>Mo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.weekbox}>
              <Text style={styles.weektxt}>Tu</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.weekbox, { backgroundColor: Colors.main }]}
            >
              <Text style={[styles.weektxt, { color: Colors.white }]}>We</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.weekbox}>
              <Text style={styles.weektxt}>Th</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.weekbox}>
              <Text style={styles.weektxt}>Fr</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.weekbox, { backgroundColor: Colors.main }]}
            >
              <Text style={[styles.weektxt, { color: Colors.white }]}>Sa</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.weekbox, { backgroundColor: Colors.main }]}
            >
              <Text style={[styles.weektxt, { color: Colors.white }]}>Su</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.set}>
            <Text
              style={[
                styles.salaryTitle,
                { marginTop: hp(2), marginBottom: hp(1) },
              ]}
            >
              Work Hours
            </Text>
            <TouchableOpacity>
              <Icon1 name="edit" size={17} color={Colors.black} />
            </TouchableOpacity>
          </View>
          <View style={styles.week}>
            <TouchableOpacity
              style={styles.timebox}
              onPress={() => setstart(true)}
            >
              <Icon2 name="time-outline" size={20} color="black" />

              <TextInput
                style={styles.timeinupt}
                onChangeText={() => console.log("first")}
                value={startTime}
                placeholder="Start Time"
                placeholderTextColor="#888"
                editable={false}
              />
            </TouchableOpacity>
            <Text style={styles.labeltxt}>To</Text>
            <TouchableOpacity
              style={styles.timebox}
              onPress={() => setend(true)}
            >
              <Icon2 name="time-outline" size={20} color="black" />

              <TextInput
                style={styles.timeinupt}
                onChangeText={() => console.log("first")}
                value={endTime}
                placeholder="End Time"
                placeholderTextColor="#888"
                editable={false}
              />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.header}>
          <Text style={styles.top}>Salon Pictures</Text>
          <TouchableOpacity>
            <Icon1 name="edit" size={17} color={Colors.black} />
          </TouchableOpacity>
        </View>

        <View
          style={[styles.header, { marginTop: hp(0), marginBottom: hp(5) }]}
        >
          <Image source={images.tt} style={styles.tt} resizeMode="contain" />
          <Image source={images.tt} style={styles.tt} resizeMode="contain" />
          <Image source={images.tt} style={styles.tt} resizeMode="contain" />
        </View>
      </ScrollView>
      <DateTimePicker
        isVisible={start}
        mode="time"
        onConfirm={handlestart}
        onCancel={hidestartPicker}
      />
      <DateTimePicker
        isVisible={end}
        mode="time"
        onConfirm={handleend}
        onCancel={hideendPicker}
      />
    </View>
  );
};
export default Editsalonprofile;
const styles = StyleSheet.create({
  tt: {
    width: wp(26),
    height: hp(15),
  },
  set: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: wp(90),
  },
  label: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: Colors.black,
    marginBottom: hp(1),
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
    justifyContent: "space-between",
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
    width: 120,
    height: 120,
    borderRadius: 60,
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
  messageButton: {
    flexDirection: "row",
    backgroundColor: "#AF9C80",
    padding: 10,
    borderRadius: wp(2),
    width: wp(36),
    alignItems: "center",
    justifyContent: "center",
    marginTop: hp(3),
  },
  messageText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: Colors.white,
    marginRight: wp(2),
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
});
