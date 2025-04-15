import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
  ScrollView,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import PhoneNumberInput from "react-native-phone-number-input"; // Uncomment if needed
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { useSelector, useDispatch } from "react-redux";
import { userAction } from "../../../component/redux/userdata";
import Toast from "react-native-simple-toast";
import SplashScreen from "react-native-splash-screen";

const Completeprofile = ({ navigation, route }) => {
  const tempid = useSelector((state) => state?.user?.userid);
  console.log(tempid);
  useEffect(() => {
    SplashScreen.hide();
  }, []);
  const userId = route.params?.userId;
  const userData = useSelector((state) => state?.user?.userdata);
  const phoneInputRef = useRef(null);
  const dispatch = useDispatch();
  const userType = useSelector((state) => state?.user?.cat);
  const updates = useSelector((state) => state?.user?.updates);
  const [phoneNumber, setPhoneNumberState] = useState(
    Object.keys(userData).length === 0
      ? ""
      : userData?.userInformation?.phoneNumber
  );
  // useEffect(() => {
  //   getCountryCode("+1");
  // }, [Object.keys(userData).length !== 0]);

  const [code, setcode] = useState("27");
  const [codelet, setcodelet] = useState("ZA");
  // console.log(codelet);

  const [err, seterr] = useState("");
  const validApi = () => {
    if (code == "") {
      seterr("Please select country code");
    } else if (phoneNumber == "") {
      seterr("Please enter you phone number");
    } else {
      const routingData = updates
        ? {
            phoneCountryCode: code,
            phoneNumber: phoneNumber,
          }
        : {
            userId: userId ? userId : tempid,
            phoneCountryCode: code,
            phoneNumber: phoneNumber,
          };

      navigation.navigate("step2", { routingData });
    }
  };
  // const countryDialCodes = {
  //   "+1": "US", // United States, Canada, and other NANP countries
  //   "+7": "RU", // Russia
  //   "+20": "EG", // Egypt
  //   "+27": "ZA", // South Africa
  //   "+30": "GR", // Greece
  //   "+31": "NL", // Netherlands
  //   "+32": "BE", // Belgium
  //   "+33": "FR", // France
  //   "+34": "ES", // Spain
  //   "+36": "HU", // Hungary
  //   "+39": "IT", // Italy
  //   "+40": "RO", // Romania
  //   "+41": "CH", // Switzerland
  //   "+43": "AT", // Austria
  //   "+44": "GB", // United Kingdom
  //   "+45": "DK", // Denmark
  //   "+46": "SE", // Sweden
  //   "+47": "NO", // Norway
  //   "+48": "PL", // Poland
  //   "+49": "DE", // Germany
  //   "+51": "PE", // Peru
  //   "+52": "MX", // Mexico
  //   "+53": "CU", // Cuba
  //   "+54": "AR", // Argentina
  //   "+55": "BR", // Brazil
  //   "+56": "CL", // Chile
  //   "+57": "CO", // Colombia
  //   "+58": "VE", // Venezuela
  //   "+60": "MY", // Malaysia
  //   "+61": "AU", // Australia
  //   "+62": "ID", // Indonesia
  //   "+63": "PH", // Philippines
  //   "+64": "NZ", // New Zealand
  //   "+65": "SG", // Singapore
  //   "+66": "TH", // Thailand
  //   "+81": "JP", // Japan
  //   "+82": "KR", // South Korea
  //   "+84": "VN", // Vietnam
  //   "+86": "CN", // China
  //   "+90": "TR", // Turkey
  //   "+91": "IN", // India
  //   "+92": "PK", // Pakistan
  //   "+93": "AF", // Afghanistan
  //   "+94": "LK", // Sri Lanka
  //   "+95": "MM", // Myanmar
  //   "+98": "IR", // Iran
  //   "+212": "MA", // Morocco
  //   "+213": "DZ", // Algeria
  //   "+216": "TN", // Tunisia
  //   "+218": "LY", // Libya
  //   "+220": "GM", // Gambia
  //   "+221": "SN", // Senegal
  //   "+222": "MR", // Mauritania
  //   "+223": "ML", // Mali
  //   "+224": "GN", // Guinea
  //   "+225": "CI", // Ivory Coast
  //   "+226": "BF", // Burkina Faso
  //   "+227": "NE", // Niger
  //   "+228": "TG", // Togo
  //   "+229": "BJ", // Benin
  //   "+230": "MU", // Mauritius
  //   "+231": "LR", // Liberia
  //   "+232": "SL", // Sierra Leone
  //   "+233": "GH", // Ghana
  //   "+234": "NG", // Nigeria
  //   "+235": "TD", // Chad
  //   "+236": "CF", // Central African Republic
  //   "+237": "CM", // Cameroon
  //   "+238": "CV", // Cape Verde
  //   "+239": "ST", // Sao Tome and Principe
  //   "+240": "GQ", // Equatorial Guinea
  //   "+241": "GA", // Gabon
  //   "+242": "CG", // Republic of the Congo
  //   "+243": "CD", // Democratic Republic of the Congo
  //   "+244": "AO", // Angola
  //   "+245": "GW", // Guinea-Bissau
  //   "+248": "SC", // Seychelles
  //   "+249": "SD", // Sudan
  //   "+250": "RW", // Rwanda
  //   "+251": "ET", // Ethiopia
  //   "+252": "SO", // Somalia
  //   "+253": "DJ", // Djibouti
  //   "+254": "KE", // Kenya
  //   "+255": "TZ", // Tanzania
  //   "+256": "UG", // Uganda
  //   "+257": "BI", // Burundi
  //   "+258": "MZ", // Mozambique
  //   "+260": "ZM", // Zambia
  //   "+261": "MG", // Madagascar
  //   "+262": "RE", // Réunion
  //   "+263": "ZW", // Zimbabwe
  //   "+264": "NA", // Namibia
  //   "+265": "MW", // Malawi
  //   "+266": "LS", // Lesotho
  //   "+267": "BW", // Botswana
  //   "+268": "SZ", // Eswatini
  //   "+269": "KM", // Comoros
  //   "+290": "SH", // Saint Helena
  //   "+291": "ER", // Eritrea
  //   "+297": "AW", // Aruba
  //   "+298": "FO", // Faroe Islands
  //   "+299": "GL", // Greenland
  //   "+350": "GI", // Gibraltar
  //   "+351": "PT", // Portugal
  //   "+352": "LU", // Luxembourg
  //   "+353": "IE", // Ireland
  //   "+354": "IS", // Iceland
  //   "+355": "AL", // Albania
  //   "+356": "MT", // Malta
  //   "+357": "CY", // Cyprus
  //   "+358": "FI", // Finland
  //   "+359": "BG", // Bulgaria
  //   "+370": "LT", // Lithuania
  //   "+371": "LV", // Latvia
  //   "+372": "EE", // Estonia
  //   "+373": "MD", // Moldova
  //   "+374": "AM", // Armenia
  //   "+375": "BY", // Belarus
  //   "+376": "AD", // Andorra
  //   "+377": "MC", // Monaco
  //   "+378": "SM", // San Marino
  //   "+380": "UA", // Ukraine
  //   "+381": "RS", // Serbia
  //   "+382": "ME", // Montenegro
  //   "+383": "XK", // Kosovo
  //   "+385": "HR", // Croatia
  //   "+386": "SI", // Slovenia
  //   "+387": "BA", // Bosnia and Herzegovina
  //   "+389": "MK", // North Macedonia
  //   "+420": "CZ", // Czech Republic
  //   "+421": "SK", // Slovakia
  //   "+423": "LI", // Liechtenstein
  //   "+500": "FK", // Falkland Islands
  //   "+501": "BZ", // Belize
  //   "+502": "GT", // Guatemala
  //   "+503": "SV", // El Salvador
  //   "+504": "HN", // Honduras
  //   "+505": "NI", // Nicaragua
  //   "+506": "CR", // Costa Rica
  //   "+507": "PA", // Panama
  //   "+508": "PM", // Saint Pierre and Miquelon
  //   "+509": "HT", // Haiti
  //   "+590": "GP", // Guadeloupe
  //   "+591": "BO", // Bolivia
  //   "+592": "GY", // Guyana
  //   "+593": "EC", // Ecuador
  //   "+594": "GF", // French Guiana
  //   "+595": "PY", // Paraguay
  //   "+596": "MQ", // Martinique
  //   "+597": "SR", // Suriname
  //   "+598": "UY", // Uruguay
  //   "+599": "CW", // Curaçao
  //   "+670": "TL", // Timor-Leste
  //   "+672": "NF", // Norfolk Island
  //   "+673": "BN", // Brunei
  //   "+674": "NR", // Nauru
  //   "+675": "PG", // Papua New Guinea
  //   "+676": "TO", // Tonga
  //   "+677": "SB", // Solomon Islands
  //   "+678": "VU", // Vanuatu
  //   "+679": "FJ", // Fiji
  //   "+680": "PW", // Palau
  //   "+681": "WF", // Wallis and Futuna
  //   "+682": "CK", // Cook Islands
  //   "+683": "NU", // Niue
  //   "+685": "WS", // Samoa
  //   "+686": "KI", // Kiribati
  //   "+687": "NC", // New Caledonia
  //   "+688": "TV", // Tuvalu
  //   "+689": "PF", // French Polynesia
  //   "+690": "TK", // Tokelau
  //   "+691": "FM", // Micronesia
  //   "+692": "MH",
  // };
  // function getCountryCode(dialCode) {
  //   if (countryDialCodes?.hasOwnProperty(dialCode)) {
  //     setcodelet(countryDialCodes[dialCode]);
  //   } else {
  //     return "Dial code not found";
  //   }
  // }
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() =>
            updates == true
              ? dispatch(userAction.updating(false))
              : navigation.goBack()
          }
        >
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Complete Profile</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView>
        <View style={styles.barview}>
          <View
            style={[
              styles.subbar,
              {
                width:
                  userType == "professional"
                    ? wp((1 / 7) * 70)
                    : wp((1 / 8) * 70),
              },
            ]}
          />
        </View>
        <Text style={styles.description}>
          Please provide your phone number.
        </Text>
        <View style={styles.inputContainer}>
          <PhoneNumberInput
            ref={phoneInputRef}
            value={phoneNumber}
            onChangeText={(text) => {
              setPhoneNumberState(text);
            }}
            onChangeFormattedText={() => {
              const code = phoneInputRef.current?.getCallingCode();
              setcode(`+${code}`);
            }}
            defaultCode={"ZA"}
            layout="first"
            withShadow
            containerStyle={{
              backgroundColor: Colors.white,
              height: hp(6),
              width: wp(90),
              elevation: 2,
              // borderWidth: 1,
              // borderColor: Colors.inputback,
              borderRadius: wp(2),
              marginTop: hp(2),
            }}
            textContainerStyle={{
              backgroundColor: Colors.white,
              height: hp(6),
              justifyContent: "center",
              elevation: 0,
              width: wp(90),
              borderRadius: wp(2),
            }}
            textInputStyle={{
              color: "black",
              fontSize: 14,
              fontFamily: fonts.regular,
              height: hp(6),
              width: wp(50),
              top: 2,
              letterSpacing: 1,
            }}
            codeTextStyle={{
              color: "black",
              fontSize: 12,
            }}
          />
        </View>
        <Text
          style={{
            fontSize: 12,
            fontFamilyL: fonts.regular,
            color: "red",
            textAlign: "center",
            marginTop: hp("48"),
          }}
        >
          {err}
        </Text>
        <TouchableOpacity style={styles.button} onPress={validApi}>
          <Text style={styles.buttonText}>Continue</Text>
          <Icon name="navigate-next" size={20} color="white" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default Completeprofile;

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
    paddingBottom: hp("2%"),
  },
  headerTitle: {
    textAlign: "center",
    color: Colors.black,
    fontFamily: fonts.medium,
    fontSize: 18,
  },
  description: {
    fontSize: 16,
    color: Colors.black,
    textAlign: "center",
    marginVertical: hp("4.5%"),
    paddingHorizontal: wp("7%"),
    fontFamily: fonts.semibold,
  },
  inputContainer: {
    justifyContent: "center",
    paddingHorizontal: wp("2%"),
    marginTop: hp("2%"),
    height: hp(6),
    alignSelf: "center",
  },
  button: {
    flexDirection: "row",
    width: wp("90%"),
    height: hp(6),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.main,
    borderRadius: hp("10"),
    marginTop: hp("2"),
  },
  buttonText: {
    color: Colors.white,
    marginRight: wp("2%"),
    fontSize: 16,
    fontFamily: fonts.medium,
    letterSpacing: 1,
  },
  containerSkip: {
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: hp("2%"),
  },
  skipText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: Colors.black,
    marginTop: hp(1),
  },
  icn: {
    width: wp(60),
    marginBottom: hp(3),
    alignSelf: "center",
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
