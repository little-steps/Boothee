// import React from 'react';
// import {
//   ScrollView,
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TouchableOpacity,
//   TextInput,
//   StatusBar,
//   Platform,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons';
// import Icon1 from 'react-native-vector-icons/AntDesign';
// import Colors, {images, fonts} from '../../../constant';

// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import Button from '../../../component/button';

// const Editprofile = ({navigation}) => {
//   const profileData = {
//     image: require('../../../assets/images/man.png'),
//     name: 'John Doe',
//     category: 'Hair Specialist',
//     location: 'San Francisco',
//     about:
//       'John Doe has over 10 years of experience in hair styling and has worked with numerous celebrities. He specializes in modern techniques and ensures the best care for his clients.',
//   };

//   return (
//     <View style={styles.root}>
//       <StatusBar
//         backgroundColor="#FAF8F7"
//         translucent
//         barStyle="dark-content"
//       />
//       <View style={styles.set}>
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Icon name="arrow-back-ios" size={20} color={Colors.black} />
//         </TouchableOpacity>
//       </View>
//       <ScrollView
//         style={styles.container}
//         contentContainerStyle={styles.contentContainer}
//         showsVerticalScrollIndicator={false}>
//         <View style={{alignSelf: 'center'}}>
//           <Image source={profileData.image} style={styles.profileImage} />
//           <TouchableOpacity
//             style={{
//               width: wp(8),
//               height: wp(8),
//               backgroundColor: Colors.main,
//               borderRadius: wp(5),
//               alignItems: 'center',
//               justifyContent: 'center',
//               elevation: 3,
//               position: 'absolute',
//               right: wp(2),
//               bottom: hp(-0.5),
//             }}>
//             <Icon1 name="edit" size={16} color={Colors.white} />
//           </TouchableOpacity>
//         </View>
//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             alignSelf: 'center',
//             marginTop: hp(1),
//           }}>
//           <Text style={styles.name}>{profileData.name} </Text>
//         </View>
//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             alignSelf: 'center',
//           }}>
//           <Text style={styles.category}>{profileData.category} </Text>
//           <TouchableOpacity>
//             <Icon1 name="edit" size={17} color={Colors.black} />
//           </TouchableOpacity>
//         </View>

//         <View style={styles.locationContainer}>
//           <Icon name="location-pin" size={15} color={Colors.main} />
//           <Text style={styles.location}>{profileData.location} </Text>
//           <TouchableOpacity>
//             <Icon1 name="edit" size={17} color={Colors.black} />
//           </TouchableOpacity>
//         </View>
//         <Button text="Upload New Cv" top="2" wid="90" bor="2" btom="2" />
//         <View style={styles.set}>
//           <Text style={[styles.title, {marginTop: hp(2)}]}>About</Text>
//           <TouchableOpacity>
//             <Icon1 name="edit" size={17} color={Colors.black} />
//           </TouchableOpacity>
//         </View>

//         <Text style={styles.des}>
//           At Jenny’s Saloon, we blend beauty with artistry. Seeking makeup
//           artists to join our team in crafting personalized looks that leave
//           lasting impressions.
//         </Text>
//         <View style={styles.set}>
//           <Text style={[styles.title, {marginTop: hp(2)}]}>
//             Salary Expectations
//           </Text>
//           <TouchableOpacity>
//             <Icon1 name="edit" size={17} color={Colors.black} />
//           </TouchableOpacity>
//         </View>
//         <View style={styles.box}>
//           <Text style={styles.txtr}>
//             <Text style={styles.txtb}>Booth Rent:</Text> Not More than
//             <Text style={styles.txtb}> $200/Week</Text>
//           </Text>
//         </View>
//         <View style={styles.box}>
//           <Text style={styles.txtr}>
//             <Text style={styles.txtb}>Commission:</Text> Not Less than
//             <Text style={styles.txtb}> 50%</Text>
//           </Text>
//         </View>
//         <View style={styles.box}>
//           <Text style={styles.txtr}>
//             <Text style={styles.txtb}>Salary:</Text> Not Less than
//             <Text style={styles.txtb}> $40,000/year</Text>
//           </Text>
//         </View>
//         <View style={styles.box}>
//           <Text style={styles.txtr}>
//             <Text style={styles.txtb}>Hourly:</Text> Not Less than
//             <Text style={styles.txtb}> $50/hour</Text>
//           </Text>
//         </View>
//         <View style={[styles.box, {marginBottom: hp(4)}]}>
//           <Text style={styles.txtr}>
//             <Text style={styles.txtb}>Lease Fee:</Text> Not More than
//             <Text style={styles.txtb}> $300/Month</Text>
//           </Text>
//         </View>
//         <View style={styles.set}>
//           <Text style={styles.title}>Position</Text>

//           <TouchableOpacity>
//             <Icon1 name="edit" size={17} color={Colors.black} />
//           </TouchableOpacity>
//         </View>
//         <View style={styles.box}>
//           <Text style={styles.boxtitile}>Service Provider</Text>
//         </View>

//         <View style={styles.set}>
//           <Text style={[styles.title, {marginTop: hp(2)}]}>Profession</Text>

//           <TouchableOpacity>
//             <Icon1 name="edit" size={17} color={Colors.black} />
//           </TouchableOpacity>
//         </View>

//         <View
//           style={[
//             styles.box,
//             {
//               flexDirection: 'row',
//               alignItems: 'center',
//               justifyContent: 'space-between',
//             },
//           ]}>
//           <Text style={styles.boxtitile}>Brow Artist</Text>
//           <Icon name="keyboard-arrow-down" size={24} color={'black'} />
//         </View>

//         <View style={styles.set}>
//           <Text style={[styles.title, {marginTop: hp(2)}]}>
//             Work Availability
//           </Text>

//           <TouchableOpacity>
//             <Icon1 name="edit" size={17} color={Colors.black} />
//           </TouchableOpacity>
//         </View>

//         <View
//           style={[
//             styles.box,
//             {
//               flexDirection: 'row',
//               alignItems: 'center',
//               justifyContent: 'space-between',
//             },
//           ]}>
//           <Text style={styles.boxtitile}>Mon -Wed</Text>
//           <Text
//             style={{
//               fontSize: 12,
//               color: Colors.temp,
//               fontFamily: fonts.regular,
//             }}>
//             9:00 am - 6:00 pm
//           </Text>
//         </View>
//         <View
//           style={[
//             styles.box,
//             {
//               flexDirection: 'row',
//               alignItems: 'center',
//               justifyContent: 'space-between',
//               marginTop: hp(2),
//             },
//           ]}>
//           <Text style={styles.boxtitile}>Flexible hours</Text>
//         </View>
//         <View style={styles.header}>
//           <Text style={styles.top}>Portfolio</Text>
//           <Text style={styles.see}>See All</Text>
//         </View>

//         <View style={[styles.header, {marginTop: hp(0), marginBottom: hp(5)}]}>
//           <Image source={images.tt} style={styles.tt} resizeMode="contain" />
//           <Image source={images.tt} style={styles.tt} resizeMode="contain" />
//           <Image source={images.tt} style={styles.tt} resizeMode="contain" />
//         </View>
//       </ScrollView>
//     </View>
//   );
// };
// export default Editprofile;
// const styles = StyleSheet.create({
//   tt: {
//     width: wp(28),
//     height: hp(15),
//   },
//   set: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     width: wp(90),
//     marginTop: hp(4),
//     marginBottom: hp(1),
//   },
//   top: {
//     fontSize: 16,
//     color: Colors.black,
//     fontFamily: fonts.semibold,
//   },
//   see: {
//     fontSize: 12,
//     color: Colors.main,
//     fontFamily: fonts.regular,
//   },
//   root: {
//     backgroundColor: '#FAF8F7',
//     flex: 1,
//     paddingHorizontal: wp(5),
//     paddingTop: Platform.OS == 'ios' ? hp(0) : hp(5),
//   },
//   textTitle: {
//     color: '#282828',
//     fontFamily: 'Inter_500Medium',
//     fontSize: 16,
//   },

//   textRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 20,
//   },
//   textAction: {
//     color: '#AF9C80',
//     fontFamily: 'Inter_500Medium', // Font family
//     fontSize: 12, // Font size
//   },

//   container: {
//     flex: 1,
//     backgroundColor: '#FAF8F7',
//   },
//   sendIcon: {
//     color: 'white',
//     transform: [{rotate: '315deg'}],
//   },
//   contentContainer: {
//     // alignItems: 'center',
//   },
//   profileImage: {
//     width: 120,
//     height: 120,
//     borderRadius: 60,
//     alignSelf: 'center',
//   },
//   name: {
//     fontSize: 18,
//     fontFamily: fonts.medium,
//     marginTop: hp(1),
//     color: Colors.black,
//     textAlign: 'center',
//   },
//   category: {
//     fontSize: 14,
//     fontFamily: fonts.regular,
//     color: Colors.black,
//     marginTop: hp(0.5),
//     textAlign: 'center',
//   },
//   locationContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 5,
//     alignSelf: 'center',
//   },
//   location: {
//     fontSize: 14,
//     marginLeft: wp(1),
//     fontFamily: fonts.regular,
//     color: Colors.black,
//   },
//   title: {
//     fontSize: 16,
//     color: Colors.black,
//     fontFamily: fonts.medium,
//   },
//   des: {
//     fontSize: 14,
//     color: '#7F7F7F',
//     fontFamily: fonts.regular,
//     marginBottom: hp(2),
//   },
//   box: {
//     width: wp(90),
//     height: hp(6),
//     borderRadius: wp(3),
//     justifyContent: 'center',
//     paddingHorizontal: wp(3),
//     backgroundColor: Colors.white,
//     marginTop: hp(2),
//   },
//   boxtitile: {
//     fontSize: 12,
//     color: Colors.black,
//     fontFamily: fonts.medium,
//   },
//   txtb: {
//     fontSize: 14,
//     fontFamily: fonts.semibold,
//     color: '#524532',
//   },
//   txtr: {
//     fontSize: 14,
//     fontFamily: fonts.regular,
//     color: Colors.temp,
//   },
// });

import React from "react";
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

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
const Editprofile = ({ navigation }) => {
  const profileData = {
    image: require("../../../assets/images/man.png"),
    name: "John Doe",
    category: "Hair Specialist",
    location: "San Francisco",
    about:
      "John Doe has over 10 years of experience in hair styling and has worked with numerous celebrities. He specializes in modern techniques and ensures the best care for his clients.",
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
          <Image source={profileData.image} style={styles.profileImage} />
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

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            alignSelf: "center",
          }}
        >
          <Text style={styles.category}>{profileData.category} </Text>
          <TouchableOpacity>
            <Icon1 name="edit" size={17} color={Colors.black} />
          </TouchableOpacity>
        </View>
        <View style={styles.locationContainer}>
          <Icon name="location-pin" size={15} color={Colors.main} />
          <Text style={styles.location}>{profileData.location}</Text>
          <TouchableOpacity style={{ marginLeft: wp(2) }}>
            <Icon1 name="edit" size={17} color={Colors.black} />
          </TouchableOpacity>
        </View>

        <Button text="Upload New Cv" top="2" wid="90" bor="2" btom="2" />
        <View style={styles.set}>
          <Text style={[styles.salaryTitle, { marginTop: 0 }]}>About</Text>
          <TouchableOpacity>
            <Icon1 name="edit" size={17} color={Colors.black} />
          </TouchableOpacity>
        </View>
        <Text style={styles.aboutText}>{profileData.about}</Text>
        <View style={styles.set}>
          <Text style={[styles.salaryTitle, { marginTop: hp(2) }]}>
            Profession & Expertise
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
          <Text style={[styles.salaryTitle, { marginTop: hp(2) }]}>
            Salary Expectation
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
            <Text style={styles.highlightText}>$200 / week</Text>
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

        {/* <Text style={styles.salaryTitle}>Work Availability</Text> */}
        <View style={styles.set}>
          <Text style={[styles.salaryTitle, { marginTop: hp(2) }]}>
            Work Availability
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
            <View style={styles.timebox}>
              <Icon2 name="time-outline" size={20} color="black" />

              <TextInput
                style={styles.timeinupt}
                onChangeText={() => console.log("first")}
                // value={leaseFee}
                placeholder="Start Time"
                placeholderTextColor="#888"
                editable={false}
              />
            </View>
            <Text style={styles.labeltxt}>To</Text>
            <View style={styles.timebox}>
              <Icon2 name="time-outline" size={20} color="black" />

              <TextInput
                style={styles.timeinupt}
                onChangeText={() => console.log("first")}
                // value={leaseFee}
                placeholder="End Time"
                placeholderTextColor="#888"
                editable={false}
              />
            </View>
          </View>
        </View>

        <View style={styles.header}>
          <Text style={styles.top}>Portfolio</Text>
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
    </View>
  );
};
export default Editprofile;
const styles = StyleSheet.create({
  tt: {
    width: wp(28),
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
