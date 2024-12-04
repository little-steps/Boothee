import React, { useEffect, useState } from "react";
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
import { GetCategoriesApi } from "../../../apis";
import Loader from "../../../component/loader";
import { userAction } from "../../../component/redux/userdata";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-simple-toast";

const Step1 = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state?.user?.userdata);
  const userType = useSelector((state) => state?.user?.cat);
  const reduxct = userData?.userInformation?.categoriesId;
  const arrayw = reduxct?.split(",").map(Number);

  const codeData = route.params?.routingData;

  const [categoriesData, setcategoriesData] = useState(
    reduxct ? [reduxct] : []
  );
  const [loding, setloding] = useState(false);
  useEffect(() => {
    getcat();
  }, []);

  const getcat = () => {
    setloding(true);
    GetCategoriesApi({})
      .then((res) => {
        const datres = res?.data;
        setcategoriesData(datres?.categories);
        dispatch(userAction.allcatagories(datres?.categories));
        setloding(false);
      })
      .catch((error) => {
        setloding(false);
        console.log("_____error in Login Api______", error);
        seterr(error?.message);
      });
  };

  const [expandedCategory, setExpandedCategory] = useState(null);
  const [selectedCategoriesState, setSelectedCategoriesState] = useState(
    arrayw?.length > 0 ? arrayw : []
  );
  console.log(":?:?", selectedCategoriesState);
  const toggleExpand = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  const handleSubcategorySelect = (subcategory) => {
    setSelectedCategoriesState((prevState) => {
      const updatedSubcategories = prevState.includes(subcategory.id)
        ? prevState.filter((id) => id !== subcategory.id) // Remove the id if already selected
        : [...prevState, subcategory.id]; // Add the id if not selected

      return updatedSubcategories;
    });
  };

  const handleContinue = () => {
    if (selectedCategoriesState.length == 0) {
      Toast.show("Please select atleast one category");
      return;
    }
    if (userType == "professional") {
      const data = selectedCategoriesState.join(",");
      const routingData = {
        ...codeData,
        categoriesId: data,
      };
      navigation.navigate("pro", { routingData });
    } else if (userType == "salon") {
      const data = selectedCategoriesState.join(",");
      const routingData = {
        ...codeData,
        categoriesId: data,
      };
      navigation.navigate("stepsaloon", { routingData });
    } else {
      const data = selectedCategoriesState.join(",");
      const routingData = {
        ...codeData,
        categoriesId: data,
      };
      navigation.navigate("privateprofile2", { routingData });
      // navigation.navigate(
      //   userType == "professional"
      //     ? "pro"
      //     : userType == "salon"
      //     ? "stepsaloon"
      //     : "privateprofile"
      // );
    }
  };

  const renderSubcategories = (subcategories) => {
    const isSelected = (id) => selectedCategoriesState.includes(id);
    return subcategories.map((subcategory) => (
      <TouchableOpacity
        key={subcategory.id}
        style={[
          styles.subcategoryBox,
          isSelected(subcategory.id) ? styles.selectedSubcategoryBox : null,
        ]}
        onPress={() => handleSubcategorySelect(subcategory)}
      >
        <View style={styles.subcategoryContent}>
          <Text
            style={[
              styles.subcategoryText,
              isSelected(subcategory.id) ? { color: Colors.main } : null,
            ]}
          >
            {subcategory.name}
          </Text>
          {isSelected(subcategory.id) && (
            <Icon name="check" size={20} color={Colors.main} />
          )}
        </View>
      </TouchableOpacity>
    ));
  };

  const renderCategory = ({ item }) => {
    const hasMatchingSubcategory = item?.subcategories?.some((subcat) =>
      selectedCategoriesState.includes(subcat.id)
    );
    return (
      <View>
        <TouchableOpacity
          style={styles.box}
          onPress={() => toggleExpand(item.name)}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            {hasMatchingSubcategory && (
              <Image
                source={images.icn}
                resizeMode="contain"
                style={styles.cstyle}
              />
            )}
            <Text style={styles.btxt}>{item.name}</Text>
          </View>
          <Icon
            name={
              expandedCategory === item.name
                ? "keyboard-arrow-up"
                : "keyboard-arrow-down"
            }
            size={24}
            color="#000"
          />
        </TouchableOpacity>
        {expandedCategory === item.name && (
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
                      userType == "professional"
                        ? wp((5 / 7) * 70)
                        : wp((5 / 8) * 70),
                  },
                ]}
              />
            </View>

            <Text style={styles.description}>
              {userType === "salon"
                ? "What type of services your salon offers"
                : userType === "professional"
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
      <Loader status={loding} />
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
