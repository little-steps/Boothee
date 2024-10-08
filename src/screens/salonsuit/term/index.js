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
const Term = ({ navigation }) => {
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
        <Text style={styles.headerTitle}>Terms & Conditions</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView
        style={{ flex: 1, marginTop: hp(4) }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>
          Boothee Employment App Terms and Conditions
        </Text>
        <Text style={styles.des}>
          Welcome to Boothee! By accessing or using the Boothee app, you agree
          to comply with and be bound by the following terms and conditions (the
          “Terms”). Please read them carefully. If you do not agree to these
          Terms, you must not use the Boothee app.
        </Text>
        <Text style={styles.headertxt}>1. Acceptance of Terms:</Text>
        <Text style={styles.des}>
          By creating an account and using the Boothee app, you acknowledge that
          you have read, understood, and agree to be bound by these Terms and
          our Privacy Policy.
        </Text>
        <Text style={styles.headertxt}>2. Eligibility:</Text>
        <Text style={styles.des}>
          To use Boothee, you must be at least 18 years old and have the legal
          capacity to enter into a binding contract. By using the app, you
          represent and warrant that you meet these requirements.
        </Text>
        <Text style={styles.headertxt}>3. Account Registration</Text>
        <Text style={styles.des}>
          3.1. To access certain features of Boothee, you must register for an
          account.
        </Text>
        <Text style={styles.des}>
          3.2. You agree to provide accurate, current, and complete information
          during the registration process and to update such information to keep
          it accurate, current, and complete.
        </Text>
        <Text style={styles.des}>
          3.3. You are responsible for safeguarding your password and for any
          activities or actions under your account.
        </Text>
        <Text style={styles.headertxt}>4. Use of the App</Text>
        <Text style={styles.des}>
          4.1. Boothee grants you a limited, non-exclusive, non-transferable,
          and revocable license to use the app for its intended purpose.
        </Text>
        <Text style={[styles.des, { marginBottom: hp(1) }]}>
          4.2. You agree not to:
        </Text>
        <Text style={[styles.des, { paddingLeft: wp(7), marginBottom: hp(1) }]}>
          • Use the app for any unlawful purpose.
        </Text>
        <Text style={[styles.des, { paddingLeft: wp(7), marginBottom: hp(1) }]}>
          • Impersonate any person or entity or falsely state or otherwise
          misrepresent your affiliation with a person or entity.
        </Text>
        <Text style={[styles.des, { paddingLeft: wp(7), marginBottom: hp(1) }]}>
          • Interfere with or disrupt the app or servers or networks connected
          to the app.
        </Text>
        <Text style={styles.headertxt}>5. Job Postings and Applications</Text>
        <Text style={styles.des}>
          5.1. Employers can post job listings and communicate with potential
          employees through the app.
        </Text>
        <Text style={styles.des}>
          5.2. Employees can search for job opportunities and apply through the
          app.
        </Text>
        <Text style={styles.des}>
          5.3. Boothee does not guarantee employment or the accuracy of job
          listings and is not responsible for any employment decisions made by
          employers or employees.
        </Text>
        <Text style={styles.headertxt}>5. Confidentiality:</Text>
        <Text style={styles.des}>
          The Contractor agrees to maintain the confidentiality of any
          proprietary or sensitive information obtained through the use of
          Boothee, including but not limited to salon business practices, client
          lists, and pricing information.
        </Text>
        <Text style={styles.headertxt}>6. Payments:</Text>
        <Text style={styles.des}>
          6.1. Boothee may offer paid services or features. If you choose to use
          such services, you agree to pay the applicable fees.
        </Text>
        <Text style={styles.des}>
          6.2. All payments are non-refundable unless otherwise stated.
        </Text>

        <Text style={styles.headertxt}>7. Intellectual Property:</Text>
        <Text style={styles.des}>
          7.1. The app and its content, features, and functionality are and will
          remain the exclusive property of Boothee and its licensors.
        </Text>
        <Text style={styles.des}>
          7.2. You may not reproduce, distribute, modify, create derivative
          works of, publicly display, publicly perform, republish, download,
          store, or transmit any of the material on our app.{" "}
        </Text>
        <Text style={styles.headertxt}>8. Termination:</Text>
        <Text style={styles.des}>
          8.1. Boothee may terminate or suspend your account and access to the
          app at any time, without prior notice or liability, for any reason
          whatsoever, including without limitation if you breach these Terms.
        </Text>
        <Text style={styles.des}>
          8.2. Upon termination, your right to use the app will immediately
          cease.
        </Text>
        <Text style={styles.headertxt}>9. Limitation of Liability:</Text>
        <Text style={styles.des}>
          In no event shall Boothee, its affiliates, or their licensors, service
          providers, employees, agents, officers, or directors be liable for
          damages of any kind, arising out of or in connection with your use, or
          inability to use, the app.
        </Text>
        <Text style={styles.headertxt}>10. Indemnification:</Text>

        <Text style={styles.des}>
          You agree to defend, indemnify, and hold harmless Boothee, its
          affiliates, licensors, and service providers,
        </Text>
      </ScrollView>
    </View>
  );
};

export default Term;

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
