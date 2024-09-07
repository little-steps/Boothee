import {
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Text,
  View,
  Image,
  TextInput,
  Platform,
} from "react-native";
import React from "react";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import Button from "../../../component/button";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useSelector } from "react-redux";

const PaymentSelect = ({ navigation }) => {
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
        <Text style={styles.headerTitle}>Payment Method</Text>
        <View style={{ width: 24 }} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.txt}>Add Credit or Debit Card</Text>
        <View style={styles.viewimg}>
          <Image source={images.p5} resizeMode="contain" style={styles.ics} />
          <Image
            source={images.p4}
            resizeMode="contain"
            style={[styles.ics, { width: wp(15), height: wp(15) }]}
          />
          <Image source={images.p3} resizeMode="contain" style={styles.ics} />
          <Image
            source={images.p2}
            resizeMode="contain"
            style={[styles.ics, { tintColor: "black" }]}
          />

          <Image source={images.p1} resizeMode="contain" style={styles.ics} />
        </View>
        <Text style={styles.label}>Card Number</Text>
        <TextInput style={styles.input} placeholder="5366 1900 4378 4074" />
        <Text style={styles.label}>Date of Expiry</Text>
        <TextInput style={styles.input} placeholder="20/09" />

        <Text style={styles.label}>CVC</Text>
        <TextInput style={styles.input} placeholder="237" />

        <Text style={styles.label}>NAme of Card Holder</Text>
        <TextInput style={styles.input} placeholder="John Deo" />

        <View>
          <Text style={styles.txt2}>
            Save this card for a faster checkout next time.
          </Text>
        </View>
        <Button
          text="Done"
          top="4"
          wid="90"
          mov={() => navigation.navigate("signin")}
        />
      </View>
    </View>
  );
};

export default PaymentSelect;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
  },
  label: {
    color: "#555555",
    fontFamily: fonts.medium,
    fontSize: 14,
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
  txt: {
    color: Colors.black,
    fontFamily: fonts.medium,
    fontSize: 16,
  },
  txt2: {
    color: "#606060",
    fontFamily: fonts.medium,
    fontSize: 14,
  },
  ics: {
    width: wp(10),
    height: wp(10),
    marginRight: wp(5),
  },
  viewimg: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: hp(3),
  },
  input: {
    width: wp(90),
    borderRadius: wp(3),
    borderWidth: 1,
    borderColor: "#D6D6D6",
    height: hp(6),
    marginBottom: hp(2),
    marginTop: hp(1),
    paddingLeft: wp(3),
  },
});
