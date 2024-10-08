import {
  StyleSheet,
  TouchableOpacity,
  Text,
  ScrollView,
  View,
  StatusBar,
  Platform,
} from "react-native";
import React from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
const Aboutapp = ({ navigation }) => {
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
        <Text style={styles.headerTitle}>About Us</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView
        style={{ flex: 1, marginTop: hp(4) }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.des}>
          Welcome to Boothee! We're thrilled to introduce you to the ultimate
          salon employment app, designed to make hiring and job hunting in the
          beauty industry seamless and efficient.
        </Text>
        <Text style={styles.headertxt}>Our Story:</Text>
        <Text style={styles.des}>
          Boothee was created by a passionate cosmetologist and an experienced
          salon administrator who saw firsthand the challenges faced by both
          salon professionals and salon owners in the hiring process. With a
          combined experience of over 20 years in the beauty industry, our
          founders knew there had to be a better way to connect talent with
          opportunity.
        </Text>
        <Text style={styles.headertxt}>Our Mission:</Text>
        <Text style={styles.des}>
          Our mission at Boothee is simple: to bridge the gap between talented
          beauty professionals and the salons that need them. We aim to
          streamline the hiring process, making it faster, easier, and more
          effective for everyone involved.
        </Text>
        <Text style={[styles.headertxt, { fontSize: 16 }]}>What We Offer:</Text>
        <Text style={styles.headertxt}>For Salon Professionals:</Text>
        <Text style={styles.des}>
          Whether you're a seasoned stylist, a fresh graduate, or a freelance
          makeup artist, Boothee offers a platform where you can showcase your
          skills, experience, and portfolio. Easily find and match with salons
          and private suites.
        </Text>
        <Text style={styles.headertxt}>For Salons & Private Suites:</Text>
        <Text style={styles.des}>
          Boothee provides salon owners and managers with a comprehensive tool
          to find the right candidates quickly. Look over portfolios, desired
          pay, skills quickly and effectively.
        </Text>
        <Text style={styles.des}>
          At Boothee, we believe in the power of beauty to transform lives. Join
          our growing community of professionals and salons dedicated to
          excellence in the beauty industry. Together, we can create beautiful
          connections and stunning success stories
        </Text>
      </ScrollView>
    </View>
  );
};

export default Aboutapp;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },
  headerTitle: {
    textAlign: "center",
    color: Colors.black,
    fontFamily: fonts.medium,
    fontSize: 18,
  },
  title: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: Colors.black,
    marginBottom: hp(2),
  },
  headertxt: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: Colors.black,
    marginBottom: hp(1),
  },
  des: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: Colors.temp,
    marginBottom: hp(2),
  },
});
