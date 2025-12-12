import React, { useState, useEffect } from "react";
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
  KeyboardAvoidingView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon1 from "react-native-vector-icons/Ionicons";
import DateTimePicker from "react-native-modal-datetime-picker";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { fonts } from "../../../constant";
import moment from "moment";
import { useSelector, useDispatch } from "react-redux";
import { userAction } from "../../../component/redux/userdata";
import axios from "axios";

import {
  SignupOnboardfinancialApi,
  GetUserDetailsApi,
  SignonboardingsuitesApi,
  UpdateUserData,
} from "../../../apis";
import Loader from "../../../component/loader";
import Toast from "react-native-simple-toast";

const Step3 = ({ navigation, route }) => {
  const userData = useSelector((state) => state?.user?.userdata);
  const salaryboothdata = userData?.userInformation?.SalaryExps[0];
  const userInformationId = route.params?.id;
  const codeData = route.params?.routingData;
  const dispatch = useDispatch();
  const token = useSelector((state) => state?.user?.auth);
  const userType = useSelector((state) => state?.user?.cat);
  const updates = useSelector((state) => state?.user?.updates);
  const temptoken = useSelector((state) => state?.user?.tempauth);
  const [start, setstart] = useState(false);
  const [end, setend] = useState(false);
  const [startTime, setStartTimeState] = useState("");
  const [endTime, setEndTimeState] = useState("");
  const [pLeaseFeee, setpLeaseFeee] = useState("");
  // -------------------------------for salon $ professional-------
  const [err, seterr] = useState("");
  const [spBooth, setspBooth] = useState(salaryboothdata?.boothRent);
  const [spCom, setspCom] = useState(salaryboothdata?.commission);
  const [spSalary, setspSalary] = useState(salaryboothdata?.salary);
  const [spHour, setspHour] = useState(salaryboothdata?.hourly);
  const [spLease, setspLease] = useState(salaryboothdata?.leaseFee);
  const [totaldays, settotaldays] = useState([]);
  const [loding, setloding] = useState(false);
  const selectedDays = (newItem) => {
    settotaldays((prevItems) => {
      if (prevItems.includes(newItem)) {
        return prevItems.filter((item) => item !== newItem);
      } else {
        return [...prevItems, newItem];
      }
    });
  };

  useEffect(() => {
    if (Object.keys(userData).length !== 0) {
      if (userData?.userInformation?.SalaryExps[0]?.workingDays) {
        const weekdata = userData?.userInformation?.SalaryExps[0].workingDays;
        const daysArray = weekdata.split(",");
        settotaldays(daysArray);
        const starttem = userData?.userInformation?.SalaryExps[0]?.startTime;
        const endtem = userData?.userInformation?.SalaryExps[0]?.endTime;
        setEndTimeState(endtem);
        setStartTimeState(starttem);
      }
    }
  }, []);

  // -------------------------------for salon $ professional End-------

  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  const hidestartPicker = () => {
    setstart(false);
  };
  const handlestart = (date) => {
    const time = moment(date).format("hh:mm A");

    setStartTimeState(time);
    hidestartPicker();
  };
  // ---------
  const hideendPicker = () => {
    setend(false);
  };
  const handleend = (date) => {
    const time = moment(date).format("hh:mm A");
    setEndTimeState(time);
    hideendPicker();
  };

  // ----------------private------
  const [inputValues, setInputValues] = useState(Array(no).fill(""));
  const [no, setno] = useState(codeData?.unitSizes?.length);
  useEffect(() => {
    console.log("P:");
    setInputValues((prevValues) => {
      return Array.from(
        { length: codeData?.unitSizes?.length },
        (_, i) => prevValues[i] || ""
      );
    });
  }, [no]);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      if (Object.keys(userData).length !== 0) {
        const totalnum = userData?.privateSuiteUnits?.length;
        setno(totalnum);
        const unitRents = userData?.privateSuiteUnits?.map((unit) =>
          String(unit?.unitRent)
        );
        setInputValues(unitRents);
      }
    });
    return unsubscribe;
  }, []);

  const handleInputChange = (text, index) => {
    const updatedValues = [...inputValues];
    updatedValues[index] = text;
    setInputValues(updatedValues);
  };

  const validApi = () => {
    setloding(true);
    if (updates === true && userType !== "private") {
      dispatch(userAction.updating(false));
    } else if (updates === false && userType === "private") {
      const cal = inputValues.filter((item) => item !== "").length;
      if (cal == 0) {
        Toast.show("Please enter value atleast on unit rent");
        setloding(false);
        return;
      }
      const data = {
        ...codeData,
        unitRents: inputValues,
      };

      SignonboardingsuitesApi({ data })
        .then((res) => {
          setloding(false);
          if (res.status === 201) {
            getuser(temptoken);
            // navigation.navigate("subscription", userInformationId);
            Toast.show("User Created successfully");
          }
        })
        .catch((error) => {
          setloding(false);
          seterr(error.message);
        });
    } else if (updates === false && userType === "salon") {
      if (
        !spBooth ||
        !spCom ||
        !spSalary ||
        !spHour ||
        !spLease ||
        totaldays.length == 0 ||
        !startTime ||
        !endTime
      ) {
        setloding(false);

        Toast.show("All fields  are required");
      } else {
        const data = {
          userInformationId,
          boothRent: spBooth,
          commission: spCom,
          salary: spSalary,
          hourly: spHour,
          leaseFee: spLease,
          workingDays: totaldays.join(","),
          startTime: startTime,
          endTime: endTime,
        };

        SignupOnboardfinancialApi({ data })
          .then((res) => {
            setloding(false);
            if (res.status === 200) {
              getuser(temptoken);
              // navigation.navigate("subscription", userInformationId);

              Toast.show("User Created successfully");
            }
          })
          .catch((error) => {
            setloding(false);
            //  navigation.navigate("step3", { routingData });
            seterr(error.message);
          });
      }
    } else {
      if (
        !spBooth ||
        !spCom ||
        !spSalary ||
        !spHour ||
        !spLease ||
        totaldays.length == 0 ||
        !startTime ||
        !endTime
      ) {
        setloding(false);

        Toast.show("All fields  are required");
      } else {
        const data = {
          userInformationId,
          boothRent: spBooth,
          commission: spCom,
          salary: spSalary,
          hourly: spHour,
          leaseFee: spLease,
          workingDays: totaldays.join(","),
          startTime: startTime,
          endTime: endTime,
        };

        SignupOnboardfinancialApi({ data })
          .then((res) => {
            setloding(false);
            if (res.status === 200) {
              getuser(temptoken);
              Toast.show("User Created successfully");
            }
          })
          .catch((error) => {
            setloding(false);
            //  navigation.navigate("step3", { routingData });
            console.log("error in onboard", error);
            seterr(error.message);
          });
        // navigation.navigate(
        //   userType === "professional"
        //     ? "category"
        //     : userType === "private"
        //     ? "privateprofile2"
        //     : "subscription"
        // );
      }
    }
  };

  const updateValiApi = (tk) => {
    const token = tk;
    setloding(true);
    if (updates === true && userType != "private") {
      if (
        !spBooth ||
        !spCom ||
        !spSalary ||
        !spHour ||
        !spLease ||
        totaldays.length == 0 ||
        !startTime ||
        !endTime
      ) {
        setloding(false);
        seterr("All fields  are required");
      } else {
        const data = JSON.stringify({
          ...codeData,
          boothRent: spBooth,
          commission: spCom,
          salary: spSalary,
          hourly: spHour,
          leaseFee: spLease,
          workingDays: totaldays.join(","),
          startTime: startTime,
          endTime: endTime,
          privateSuiteUnits: null,
        });
        UpdateUserData({ data, token })
          .then((res) => {
            setloding(false);
            getuser(token);
          })
          .catch((error) => {
            setloding(false);
            seterr(error.message);
          });
      }
    } else if (updates === true && userType == "private") {
      const data_work = {
        ...codeData,
        boothRent: null,
        commission: null,
        salary: null,
        hourly: null,
        leaseFee: null,
        workingDays: null,
        startTime: null,
        endTime: null,
        unitRents: inputValues,
      };
      const mergedUnits = [
        data_work.unitRents.join(","),
        data_work.unitSizes.join(","),
      ];

      delete data_work.unitRents;
      delete data_work.unitSizes;
      const predata = userData?.privateSuiteUnits;
      console.log(predata);
      const nowdta = mergedUnits;
      // console.log(nowdta, "!!!!!!!!!!!!");

      // const result = predata.map((unit, index) => {
      //   if (nowdta.length >= 2) {
      //     const rents = nowdta[0].split(",").map(Number);
      //     const sizes = nowdta[1].split(",").map(Number);

      //     return {
      //       id: unit.id,
      //       unitSize: sizes[index] ?? unit.unitSize, // fallback if missing
      //       unitRent: rents[index] ?? unit.unitRent, // fallback if missing
      //     };
      //   } else {
      //     return {
      //       id: unit.id,
      //       unitSize: unit.unitSize,
      //       unitRent: unit.unitRent,
      //     };
      //   }
      // });

      const rents = nowdta[0].split(",").map(Number);
      const sizes = nowdta[1].split(",").map(Number);
      console.log(nowdta, "{{{");
      console.log(rents, "{{{ee");

      const result = rents.map((rent, index) => {
        const existing = predata[index];
        if (existing) {
          return {
            id: existing.id,
            unitRent: rent,
            unitSize: sizes[index] ?? existing.unitSize,
          };
        } else {
          return {
            // id: Date.now() + index,
            unitRent: rent,
            unitSize: sizes[index] ?? null,
          };
        }
      });

      console.log(result, "############");

      data_work.privateSuiteUnits = result;
      const data = JSON.stringify(data_work);
      // console.log(data, "--------");

      // setloding(false);
      // return;
      UpdateUserData({ data, token })
        .then((res) => {
          console.log("########", JSON.stringify(res));

          setloding(false);
          if (res.status === 200) {
            getuser(token);
            Toast.show("User Created successfully");
          }
        })
        .catch((error) => {
          console.log(error);
          setloding(false);
          seterr(error.message);
        });
    } else {
      if (
        !spBooth ||
        !spCom ||
        !spSalary ||
        !spHour ||
        !spLease ||
        totaldays.length == 0 ||
        !startTime ||
        !endTime
      ) {
        setloding(false);

        seterr("All fields  are required");
      } else {
        const data = {
          userInformationId,
          boothRent: spBooth,
          commission: spCom,
          salary: spSalary,
          hourly: spHour,
          leaseFee: spLease,
          workingDays: totaldays.join(","),
          startTime: startTime,
          endTime: endTime,
        };

        UpdateUserData({ data, token })
          .then((res) => {
            setloding(false);
            console.log("@@@@@@@@", JSON.stringify(res));
            if (res.status === 200) {
              getuser(token);
              Toast.show("User Created successfully");
            }
          })
          .catch((error) => {
            setloding(false);
            seterr(error.message);
          });
      }
    }
  };
  const getuser = async (token) => {
    try {
      const res = await GetUserDetailsApi({ token });
      setloding(false);
      const data = res.data;
      console.log(data, "))))))))))))");
      dispatch(userAction.userdata(data));
      dispatch(userAction.userauth(token));
      dispatch(userAction.updating(false));
    } catch (error) {
      setloding(false);
      console.log("_____error in GetUserDetailsApi Api______", error);
      console.log("Error stack:", error?.stack);
    }
  };
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior="height">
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
                  width:
                    userType == "professional"
                      ? wp((7 / 7) * 70)
                      : userType == "salon"
                      ? wp((7 / 7) * 70)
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
              ? "(8/8)"
              : userType == "salon"
              ? "(7/7)"
              : "(8/8)"}
          </Text>
          <Text style={styles.description}>
            {userType === "private"
              ? "Tell Us Your Lease Fee for Each Unit Separately"
              : userType === "professional"
              ? "Tell Us Your Salary Expectations"
              : "Tell Us Your Salary Packages"}
          </Text>
          {userType === "salon" || userType === "professional" ? (
            <>
              <Text style={styles.label}>Booth Rent</Text>

              <View style={styles.inputWrapper}>
                <Text style={styles.labeltxt}>Not more than </Text>
                <TextInput
                  style={styles.input}
                  onChangeText={(txt) => setspBooth(txt)}
                  value={spBooth}
                  placeholder="$0.00/ Month"
                  placeholderTextColor="#888"
                  keyboardType="decimal-pad"
                />
              </View>

              <Text style={styles.label}>Commission</Text>

              <View style={styles.inputWrapper}>
                <Text style={styles.labeltxt}>Not Less than </Text>
                <TextInput
                  style={[styles.input, { width: wp(20) }]}
                  onChangeText={(txt) => setspCom(txt)}
                  value={spCom}
                  placeholder="0%"
                  placeholderTextColor="#888"
                  keyboardType="decimal-pad"
                />
              </View>

              <Text style={styles.label}>Salary</Text>

              <View style={styles.inputWrapper}>
                <Text style={styles.labeltxt}>Not Less than </Text>
                <TextInput
                  style={styles.input}
                  onChangeText={(txt) => setspSalary(txt)}
                  value={spSalary}
                  placeholder="$0.00/Month"
                  placeholderTextColor="#888"
                  keyboardType="decimal-pad"
                />
              </View>

              <Text style={styles.label}>Hourly</Text>

              <View style={styles.inputWrapper}>
                <Text style={styles.labeltxt}>Not Less than </Text>
                <TextInput
                  style={styles.input}
                  onChangeText={(txt) => setspHour(txt)}
                  value={spHour}
                  placeholder="$0.00/Hour"
                  placeholderTextColor="#888"
                  keyboardType="decimal-pad"
                />
              </View>

              <Text style={styles.label}>Lease Fee</Text>

              <View style={styles.inputWrapper}>
                <Text style={styles.labeltxt}>Not more than </Text>
                <TextInput
                  style={styles.input}
                  onChangeText={(txt) => setspLease(txt)} // Update lease fee state
                  value={spLease}
                  placeholder="$0.00/Month"
                  placeholderTextColor="#888"
                  keyboardType="decimal-pad"
                />
              </View>

              <Text style={[styles.description, { marginBottom: hp(0) }]}>
                {userType === "professional"
                  ? "Select your working days"
                  : "Select Your Operational Days"}
              </Text>

              <View style={styles.week}>
                {daysOfWeek.map((day, index) => {
                  const check = totaldays?.includes(day);
                  return (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.weekbox,
                        { backgroundColor: check ? Colors.main : Colors.white },
                      ]}
                      onPress={() => selectedDays(day)}
                    >
                      <Text
                        style={[
                          styles.weektxt,
                          { color: check ? Colors.white : "#B6B6C2" },
                        ]}
                      >
                        {day?.substring(0, 2)}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.label}>Set Time</Text>
              <View style={styles.week}>
                <TouchableOpacity
                  style={styles.timebox}
                  onPress={() => setstart(true)}
                >
                  <Icon1
                    name="time-outline"
                    size={20}
                    color="black"
                    style={{ marginRight: wp(2) }}
                  />
                  <TextInput
                    // style={styles.timeinupt}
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
                  <Icon1
                    name="time-outline"
                    size={20}
                    color="black"
                    style={{ marginRight: wp(2) }}
                  />
                  <TextInput
                    // style={styles.timeinupt}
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
              <View
                style={{
                  height: hp(42),
                }}
              >
                <ScrollView showsVerticalScrollIndicator={false}>
                  {Array.from({ length: codeData?.unitSizes?.length }).map(
                    (_, index) => (
                      <View
                        style={{
                          flexDirection: "row",
                          alignItems: "center",
                          marginBottom: hp(2),
                        }}
                      >
                        <Text style={styles.labeltxt}>
                          Unit {index + 1} Rent
                        </Text>
                        <TextInput
                          style={[styles.input, { width: wp(28) }]}
                          onChangeText={(text) =>
                            handleInputChange(text, index)
                          }
                          value={inputValues[index] || ""}
                          placeholder="$0.00/Month"
                          placeholderTextColor="#888"
                          keyboardType="decimal-pad"
                        />
                      </View>
                    )
                  )}
                </ScrollView>
              </View>
            </>
          )}
          <TouchableOpacity
            style={[
              styles.button,
              {
                marginTop:
                  userType === "salon" || userType === "professional"
                    ? hp(1)
                    : hp(18),
              },
            ]}
            onPress={() => (updates ? updateValiApi(token) : validApi())}
          >
            <Text style={styles.buttonText}>Continue</Text>
            <Icon name="navigate-next" size={25} color="white" />
          </TouchableOpacity>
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
        </ScrollView>
      </KeyboardAvoidingView>
      <Loader status={loding} />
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
    justifyContent: "flex-start",
    width: wp(40),
    height: hp(5),
    backgroundColor: Colors.white,
    paddingHorizontal: wp(3),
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
