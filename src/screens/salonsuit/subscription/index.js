import {
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Text,
  View,
  Platform,
} from "react-native";
import React from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon2 from "react-native-vector-icons/Ionicons";
import Icon1 from "react-native-vector-icons/Entypo";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import { useSelector } from "react-redux";

const SubscriptionPlan = ({ navigation }) => {
  const userType = useSelector((state) => state?.user?.cat);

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
        <Text style={styles.headerTitle}>Subscriptions</Text>
        <View style={{ width: 24 }} />
      </View>
      <View style={{ flex: 1 }}>
        <View
          style={[
            styles.box,
            { marginBottom: hp(0), backgroundColor: Colors.main },
          ]}
        >
          <Text style={[styles.start, { color: Colors.white }]}>
            You are already subscribed
          </Text>
          <View
            style={{
              marginTop: hp(1),
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Icon2 name="time-outline" size={20} color="#fff" />

              <Text
                style={{
                  fontSize: 16,
                  color: "white",
                  fontFamily: fonts.medium,
                  marginLeft: wp(1),
                }}
              >
                Free/mo
              </Text>
            </View>
            <Text
              style={{
                fontSize: 12,
                color: Colors.white,
                fontFamily: fonts.regular,
              }}
            >
              03-02-2024
            </Text>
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
              <Text style={styles.free}>9.99/mo</Text>
            </View>
            <View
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
            </View>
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
              text="Cancel Subscription"
              top="5"
              bor="2"
              wid="82"
              mov={() => navigation.navigate("signin")}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default SubscriptionPlan;

const styles = StyleSheet.create({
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
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
    // height: hp(40),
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
});
