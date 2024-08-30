import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform,
  FlatList,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { AppContext } from "../../../context/AppContext";

const categoriesData = [
  {
    category: "Hairstylist",
    subcategories: [
      "Colorist",
      "Stylist",
      "Updo Specialist",
      "Texture Specialist",
      "Extensions Specialist",
      "Chemical Specialist",
      "Bridal Hairstylist",
      "Men’s Stylist",
      "Natural Hair Stylist",
    ],
  },
  {
    category: "Barber",
    subcategories: [
      "Traditional Barber",
      "Fade Specialist",
      "Beard Specialist",
      "Clipper Cut Specialist",
      "Hair Tattoo Artist",
      "Hot Towel Shave Specialist",
      "Modern Barber",
    ],
  },
  {
    category: "Tattoo Artist",
    subcategories: [
      "Black and Grey Specialist",
      "Color Tattoo Artist",
      "Realism Artist",
      "Traditional Tattoo Artist",
      "Neo-Traditional Artist",
      "Japanese Tattoo Artist",
      "Portrait Artist",
      "Biomechanical Artist",
      "Watercolor Tattoo Artist",
      "Dotwork Artist",
      "Geometric Tattoo Artist",
      "Minimalist Tattoo Artist",
    ],
  },
  {
    category: "Esthetician",
    subcategories: [
      "Facialist",
      "Acne Specialist",
      "Waxing Specialist",
      "Microdermabrasion Specialist",
      "Chemical Peel Specialist",
      "Laser Technician",
      "Anti-Aging Specialist",
      "Body Treatment Specialist",
      "Brow and Lash Specialist ",
      "Holistic Esthetician",
    ],
  },
  {
    category: "Nail Technician",
    subcategories: [
      "Manicurist",
      "Pedicure",
      "Gel Nail Specialist",
      "Acrylic Nail Specialist",
      "Nail Art Specialist",
      "Natural Nail Care Specialist",
      "Spa Manicurist/Pedicurist",
      "Nail Extension Specialist",
    ],
  },
  {
    category: "Make up Artist",
    subcategories: [
      "Bridal Makeup Artist",
      "Editorial Makeup Artist",
      "Special Effects (SFX) Makeup Artist",
      "Airbrush Makeup Artist",
      "Celebrity Makeup Artist",
      "Theatrical Makeup Artist",
      "Film and TV Makeup Artist",
      "Everyday Makeup Artist",
      "Glam Makeup Artist",
      "Cosmetic Tattoo Artist",
    ],
  },
  {
    category: "Massage therapist",
    subcategories: [
      "Swedish Massage Therapist",
      "Deep Tissue Massage Therapist",
      "Sports Massage Therapist",
      "Prenatal Massage Therapist",
      "Reflexologist",
      "Trigger Point Therapist",
      "Hot Stone Massage Therapist",
      "Aromatherapy Massage Therapist",
      "Thai Massage Therapist",
      "Myofascial Release Therapist",
      "Lymphatic Drainage Therapist",
    ],
  },
  {
    category: "Eyelash technician",
    subcategories: [
      "Classic Lash Technician",
      "Volume Lash Technician",
      "Hybrid Lash Technician",
      "Lash Lift and Tint Specialist",
      "Mega Volume Lash Technician",
      "Lash Removal Specialist",
      "Lash Health Specialist",
    ],
  },
  {
    category: "Loctician",
    subcategories: [
      "Starter Loc Specialist",
      "Maintenance Loctician",
      "Interlocking Specialist",
      "Loc Extensions Specialist",
      "Micro Loc Specialist",
    ],
  },
];

const Step1 = ({ navigation }) => {
  const { setPositioneAvailable, state } = useContext(AppContext);

  const [expandedCategory, setExpandedCategory] = useState(null);

  const [selectedCategoriesState, setSelectedCategoriesState] = useState([]);

  const toggleExpand = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  const handleSubcategorySelect = (subcategory) => {
    setSelectedCategoriesState((prevState) => {
      const categoryIndex = prevState.findIndex(
        (item) => item.category === expandedCategory
      );
      if (categoryIndex >= 0) {
        const updatedSubcategories = prevState[
          categoryIndex
        ].subcategories.includes(subcategory)
          ? prevState[categoryIndex].subcategories.filter(
              (item) => item !== subcategory
            )
          : [...prevState[categoryIndex].subcategories, subcategory];

        const updatedState = [...prevState];
        updatedState[categoryIndex].subcategories = updatedSubcategories;

        return updatedState;
      } else {
        return [
          ...prevState,
          { category: expandedCategory, subcategories: [subcategory] },
        ];
      }
    });
  };

  const handleContinue = () => {
    console.log("selectedCategoriesState", selectedCategoriesState);
    setPositioneAvailable(selectedCategoriesState);
    navigation.navigate(state.role == "saloon" ? "stepsaloon" : "step2");
  };

  const renderSubcategories = (subcategories) => {
    const categoryData = selectedCategoriesState.find(
      (item) => item.category === expandedCategory
    );

    return subcategories.map((subcategory, index) => (
      <TouchableOpacity
        key={index}
        style={[
          styles.subcategoryBox,
          categoryData && categoryData.subcategories.includes(subcategory)
            ? styles.selectedSubcategoryBox
            : null,
        ]}
        onPress={() => handleSubcategorySelect(subcategory)}
      >
        <View style={styles.subcategoryContent}>
          <Text
            style={[
              styles.subcategoryText,
              categoryData && categoryData.subcategories.includes(subcategory)
                ? { color: Colors.main }
                : null,
            ]}
          >
            {subcategory}
          </Text>
          {categoryData && categoryData.subcategories.includes(subcategory) && (
            <Icon name="check" size={20} color={Colors.main} />
          )}
        </View>
      </TouchableOpacity>
    ));
  };

  const renderCategory = ({ item }) => {
    return (
      <View>
        <TouchableOpacity
          style={styles.box}
          onPress={() => toggleExpand(item.category)}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Image
              source={images.icn}
              resizeMode="contain"
              style={styles.cstyle}
            />
            <Text style={styles.btxt}>{item.category}</Text>
          </View>
          <Icon
            name={
              expandedCategory === item.category
                ? "keyboard-arrow-up"
                : "keyboard-arrow-down"
            }
            size={24}
            color="#000"
          />
        </TouchableOpacity>
        {expandedCategory === item.category && (
          <View style={styles.subcategoryContainer}>
            {renderSubcategories(item.subcategories)}
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <FlatList
        data={categoriesData}
        renderItem={renderCategory}
        keyExtractor={(item) => item.category}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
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
                        ? wp((4 / 6) * 70)
                        : state.role == "privateSuite"
                        ? wp((6 / 8) * 70)
                        : wp((4 / 7) * 70),
                  },
                ]}
              />
            </View>

            <Text style={styles.description}>
              {state.role === "saloon"
                ? "What type of services your salon offers"
                : state.role === "professional"
                ? "Select your Expertise and Specialties."
                : "What kind of Professionals your Space can accommodate"}
            </Text>
          </>
        }
        ListFooterComponent={
          <TouchableOpacity style={styles.button} onPress={handleContinue}>
            <Text style={styles.buttonText}>Continue</Text>
            <Icon name="navigate-next" size={25} color="white" />
          </TouchableOpacity>
        }
      />
    </View>
  );
};

export default Step1;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS === "ios" ? hp(0) : hp(5),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingBottom: hp("2%"),
  },
  btxt: {
    color: Colors.black,
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  headerTitle: {
    textAlign: "center",
    color: Colors.black,
    fontFamily: fonts.medium,
    fontSize: 18,
  },
  icn: {
    width: wp(60),
    marginBottom: hp(5),
    alignSelf: "center",
  },
  description: {
    color: Colors.black,
    fontFamily: fonts.semibold,
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: wp(8),
    marginBottom: hp(3),
  },
  cstyle: {
    width: wp(5),
    height: wp(5),
    marginRight: wp(3),
  },
  box: {
    width: wp(90),
    height: hp(6),
    backgroundColor: Colors.white,
    // justifyContent: 'center',
    borderWidth: 1,
    borderColor: "#AF9C80",
    borderRadius: wp(2),
    paddingHorizontal: wp(2),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: hp(2),
  },
  subcategoryContainer: {
    paddingLeft: wp(10),
    paddingBottom: hp(2),
  },
  subcategoryBox: {
    paddingVertical: hp(1),
    backgroundColor: Colors.white,
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: "#AF9C80",
    marginBottom: hp(1),
  },
  selectedSubcategoryBox: {
    backgroundColor: Colors.white,
    borderColor: Colors.main,
  },
  subcategoryContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: wp(2),
    alignItems: "center",
  },
  subcategoryText: {
    color: Colors.black,
    fontFamily: fonts.regular,
    fontSize: 12,
  },
  button: {
    flexDirection: "row",
    width: wp("90%"),
    height: hp(6),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.main,
    borderRadius: hp("10"),
    marginVertical: hp("2"),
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
