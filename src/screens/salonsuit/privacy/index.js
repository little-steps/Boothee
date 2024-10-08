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
const Privacy = ({ navigation }) => {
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
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView
        style={{ flex: 1, marginTop: hp(4) }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Boothee’s Privacy Agreement</Text>
        <Text style={styles.headertxt}>Introduction:</Text>
        <Text style={styles.des}>
          This Privacy Agreement ("Agreement") is entered into by and between
          the user ("Contractor") and Boothee Salon Employment App ("Boothee"),
          collectively referred to as the "Parties." By downloading and using
          Boothee, the Contractor agrees to the collection, use, and protection
          of personal information as outlined in this Agreement.
        </Text>
        <Text style={styles.headertxt}>1. Data Collection:</Text>
        <Text style={styles.des}>
          Boothee will collect personal information necessary for the
          establishment of a profile. This may include, but is not limited to,
          the Contractor's full name, contact information, professional
          credentials, work history, and portfolio of work.
        </Text>
        <Text style={styles.headertxt}>2. Purpose of Data Collection:</Text>
        <Text style={styles.des}>
          The personal information collected will be used solely for the purpose
          of matching the Contractor with potential salon employment
          opportunities, facilitating communication between salons and the
          Contractor, and improving the functionality of the Boothee app.
        </Text>
        <Text style={styles.headertxt}>3. Data Use and Sharing:</Text>
        <Text style={styles.des}>
          Personal information will be used to create and manage the
          Contractor's account within the Boothee app. Boothee may share this
          information with salon businesses that are seeking to hire
          contractors, but only with the explicit consent of the Contractor.
        </Text>
        <Text style={styles.headertxt}>4. Data Protection:</Text>
        <Text style={styles.des}>
          Boothee is committed to protecting the privacy and security of the
          Contractor's personal information. We will implement appropriate
          security measures, including encryption and access controls, to
          protect personal data from unauthorized access, disclosure,
          alteration, or destruction.
        </Text>
        <Text style={styles.headertxt}>5. Confidentiality:</Text>
        <Text style={styles.des}>
          The Contractor agrees to maintain the confidentiality of any
          proprietary or sensitive information obtained through the use of
          Boothee, including but not limited to salon business practices, client
          lists, and pricing information.
        </Text>
        <Text style={styles.headertxt}>6. Non-Compete:</Text>
        <Text style={styles.des}>
          The Contractor agrees not to use the Boothee app to engage in
          employment or business activities that directly compete with Boothee's
          services for a period of one year following the termination of use of
          the app.
        </Text>
        <Text style={styles.headertxt}>7. Legal Compliance:</Text>
        <Text style={styles.des}>
          Boothee will comply with all applicable privacy laws and regulations,
          including but not limited to GDPR and CCPA, in the collection and
          processing of personal data.
        </Text>
        <Text style={styles.headertxt}>8. Agreement Updates:</Text>
        <Text style={styles.des}>
          Boothee reserves the right to update this Agreement at any time.
          Continued use of the app after such changes constitutes acceptance of
          the new terms.
        </Text>
        <Text style={styles.headertxt}>9. Acceptance:</Text>
        <Text style={styles.des}>
          By downloading and using the Boothee app, the Contractor acknowledges
          that they have read, understood, and agreed to the terms of this
          Privacy Agreement.
        </Text>

        <Text style={styles.des}>
          This Agreement is binding upon the Parties as of the date of
          downloading the Boothee app. The Contractor's use of the Boothee app
          constitutes their acceptance of this Agreement.
        </Text>
      </ScrollView>
    </View>
  );
};

export default Privacy;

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
