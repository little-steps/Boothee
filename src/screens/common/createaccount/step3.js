import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  TextInput,
  Platform,
  Alert,
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon1 from "react-native-vector-icons/Ionicons";
import DateTimePicker from "react-native-modal-datetime-picker";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { fonts } from "../../../constant";
import { AppContext } from "../../../context/AppContext"; // Import the context
import { URL } from "../../../constant/appConstant";
import moment from "moment";

const Step3 = ({ navigation, route }) => {
  const user = route.params?.type;
  const [start, setstart] = useState(false);
  const [end, setend] = useState(false);

  const {
    setLeaseFee,
    setBoothRent,
    setCommission,
    setSalary,
    setHourlyRate,
    setStartTime,
    setEndTime,
    toggleSelectedDay, // Access toggleSelectedDay
    state,
  } = useContext(AppContext); // Access context setters

  const [leaseFee, setLeaseFeeState] = useState("");
  const [boothRent, setBoothRentState] = useState("");
  const [commission, setCommissionState] = useState("");
  const [salary, setSalaryState] = useState("");
  const [hourlyRate, setHourlyRateState] = useState("");
  const [startTime, setStartTimeState] = useState("");
  const [endTime, setEndTimeState] = useState("");
  console.log(startTime, endTime);
  const handleContinue = async () => {
    setLeaseFee(leaseFee);
    setBoothRent(boothRent);
    setCommission(commission);
    setSalary(salary);
    setHourlyRate(hourlyRate);
    setStartTime(startTime);
    setEndTime(endTime);

    if (state.role === "professional") {
      try {
        const payload = {
          username: state.saloonName || state.email.split("@")[0],
          role: state.role,
          email: state.email,
          password: state.password,
          phoneNumber: state.phoneNumber,
          address: state.location,
          positionAvailable: state.positionAvailable, // Corrected from `positioneAvailable`
          whatWeOffer: state.whatWeOffer,
          logo: state.logo,
          leaseFee: state.leaseFee,
          boothRent: state.boothRent,
          commission: state.commission,
          salary: state.salary,
          hourlyRate: state.hourlyRate,
          startTime: state.startTime,
          endTime: state.endTime,
          selectedDays: state.selectedDays,
          aboutUs: state.aboutUs,
        };

        console.log("payload", payload);

        const response = await fetch(URL + "/api/users/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (response.status === 201) {
          navigation.navigate("signin");
        } else {
          console.log("response", response);
          const errorMessage = await response.text();
          Alert.alert(
            "Signup Failed",
            errorMessage || "Something went wrong. Please try again."
          );
        }
      } catch (error) {
        console.error("Error during signup:", error);
        Alert.alert(
          "Error",
          "Unable to connect to the server. Please try again later."
        );
      }
    } else {
      navigation.navigate("subscription");
    }
  };

  const daysOfWeek = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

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
                state.role == "saloon"
                  ? wp((6 / 6) * 70)
                  : state.role == "privateSuite"
                  ? wp((8 / 8) * 70)
                  : wp((7 / 7) * 70),
            },
          ]}
        />
      </View>
      <ScrollView>
        <Text style={styles.description}>
          {state.role === "privateSuite"
            ? "Tell Us Your Lease Fee for Each Unit Separately"
            : state.role === "professional"
            ? "Tell Us Your Salary Expectations"
            : "Tell Us Your Salary Packages"}
        </Text>
        {state.role === "saloon" || state.role === "professional" ? (
          <>
            <Text style={styles.label}>Booth Rent</Text>

            <View style={styles.inputWrapper}>
              <Text style={styles.labeltxt}>Not more than </Text>
              <TextInput
                style={styles.input}
                onChangeText={setBoothRentState}
                value={boothRent}
                placeholder="$0.00/ Week"
                placeholderTextColor="#888"
              />
            </View>

            <Text style={styles.label}>Commission</Text>

            <View style={styles.inputWrapper}>
              <Text style={styles.labeltxt}>Not Less than </Text>
              <TextInput
                style={[styles.input, { width: wp(20) }]}
                onChangeText={setCommissionState}
                value={commission}
                placeholder="0%"
                placeholderTextColor="#888"
              />
            </View>

            <Text style={styles.label}>Salary</Text>

            <View style={styles.inputWrapper}>
              <Text style={styles.labeltxt}>Not Less than </Text>
              <TextInput
                style={styles.input}
                onChangeText={setSalaryState}
                value={salary}
                placeholder="$0.00/Month"
                placeholderTextColor="#888"
              />
            </View>

            <Text style={styles.label}>Hourly</Text>

            <View style={styles.inputWrapper}>
              <Text style={styles.labeltxt}>Not Less than </Text>
              <TextInput
                style={styles.input}
                onChangeText={setHourlyRateState}
                value={hourlyRate}
                placeholder="$0.00/Hour"
                placeholderTextColor="#888"
              />
            </View>

            <Text style={styles.label}>Lease Fee</Text>

            <View style={styles.inputWrapper}>
              <Text style={styles.labeltxt}>Not more than </Text>
              <TextInput
                style={styles.input}
                onChangeText={setLeaseFeeState} // Update lease fee state
                value={leaseFee}
                placeholder="$0.00/Month"
                placeholderTextColor="#888"
              />
            </View>

            <Text style={[styles.description, { marginBottom: hp(0) }]}>
              {state.role === "professional"
                ? "Select your working days"
                : "Select Your Operational Days"}
            </Text>

            <View style={styles.week}>
              {daysOfWeek.map((day, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.weekbox,
                    state.selectedDays.includes(day) && {
                      backgroundColor: Colors.main,
                    },
                  ]}
                  onPress={() => toggleSelectedDay(day)}
                >
                  <Text
                    style={[
                      styles.weektxt,
                      state.selectedDays.includes(day) && {
                        color: Colors.white,
                      },
                    ]}
                  >
                    {day}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Set Time</Text>
            <View style={styles.week}>
              <TouchableOpacity
                style={styles.timebox}
                onPress={() => setstart(true)}
              >
                <Icon1 name="time-outline" size={20} color="black" />
                <TextInput
                  style={styles.timeinupt}
                  value={startTime}
                  placeholder="Start Time"
                  placeholderTextColor="#888"
                  editable={false}
                />
              </TouchableOpacity>
              <Text style={[styles.labeltxt, { marginRight: 0 }]}>To</Text>
              <TouchableOpacity
                style={styles.timebox}
                onPress={() => setend(true)}
              >
                <Icon1 name="time-outline" size={20} color="black" />
                <TextInput
                  style={styles.timeinupt}
                  onChangeText={setEndTimeState}
                  value={endTime}
                  placeholder="End Time"
                  placeholderTextColor="#888"
                  editable={false}
                />
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            <Text style={[styles.label, { marginBottom: hp(2) }]}>
              Lease Fee (Not More Than)
            </Text>

            <View style={styles.inputWrapper}>
              <Text style={styles.labeltxt}>Unit 1</Text>
              <TextInput
                style={styles.input}
                onChangeText={setLeaseFeeState} // Update lease fee state
                value={leaseFee}
                placeholder="$0.00/Month"
                placeholderTextColor="#888"
              />
            </View>
          </>
        )}
        <TouchableOpacity
          style={[
            styles.button,
            {
              marginTop:
                state.role === "saloon" || state.role === "professional"
                  ? hp(1)
                  : hp(53),
            },
          ]}
          // onPress={handleContinue}
          onPressIn={() =>
            navigation.navigate(
              state.role === "professional" ? "category" : "subscription"
            )
          }
        >
          <Text style={styles.buttonText}>Continue</Text>
          <Icon name="navigate-next" size={25} color="white" />
        </TouchableOpacity>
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

export default Step3;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS === "ios" ? hp(0) : hp(5),
  },
  week: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: hp(2),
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
  input: {
    backgroundColor: Colors.white,
    width: wp(40),
    height: hp(5),
    borderRadius: wp(2),
    textAlign: "center",
    borderWidth: 1,
    borderColor: "#b6b6c27d",
    marginLeft: wp(4),
  },
  timeinupt: {
    width: wp(31),
    height: hp(5),
    color: "#B6B6C2",
    fontSize: 12,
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
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginBottom: hp("3%"),
    color: Colors.black,
    paddingHorizontal: wp(4),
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
    marginRight: wp(5),
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: hp(2),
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
});
