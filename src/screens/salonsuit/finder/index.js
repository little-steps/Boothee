import React, { useRef, useState } from "react";
import {
  SafeAreaView,
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  Image,
  StatusBar,
  Platform,
} from "react-native";
import Swiper from "react-native-deck-swiper";
import Icon from "react-native-vector-icons/MaterialIcons";
import Colors, { images, fonts } from "../../../constant";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useSelector } from "react-redux";

const Finder = ({ navigation }) => {
  const userType = useSelector((state) => state?.user?.cat);

  const [cardmove, setcardmove] = useState(0);
  const [cards, setfirst] = useState([
    {
      id: 1,
      name: "John Doe",
      category: "Cosmetologist Service Provider",
      location: "Los Angeles, California",
      image: "https://via.placeholder.com/150",
    },
    {
      id: 2,
      name: "John Doe",
      category: "Graphic Designer",
      location: "New York",
      image: "https://via.placeholder.com/150",
    },
    {
      id: 3,
      name: "John Doe",
      category: "Web Developer",
      location: "New York",
      image: "https://via.placeholder.com/150",
    },
    {
      id: 4,
      name: "John Doe",
      category: "Web Developer",
      location: "New York",
      image: "https://via.placeholder.com/150",
    },
  ]);

  const swiperRef = useRef(null);

  const rightMove = () => {
    swiperRef.current.swipeRight();
  };
  const leftMove = () => {
    swiperRef.current.swipeLeft();
  };
  const clickLike = (obj) => {
    console.log(obj);
  };
  return (
    <View style={styles.safeArea}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <Text style={styles.header}>Pro Finder</Text>
      <Text style={styles.subHeader}>Swipe for Talent</Text>
      <View style={styles.setview}>
        <Swiper
          ref={swiperRef}
          cards={cards}
          style={styles.SwiperStyle}
          renderCard={(card) => (
            <View style={styles.card}>
              {/* <Image
                source={images.right}
                resizeMode="contain"
                style={styles.right}
              /> */}
              <Image source={images.man} style={styles.profilePic} />
              <Text style={styles.cardText}>{card.name}</Text>
              <Text style={styles.userType}>{card.category}</Text>
              <View style={styles.locationRow}>
                <Icon name="location-pin" size={20} color={Colors.main} />
                <Text style={styles.locationText}>{card.location}</Text>
              </View>

              <View style={styles.salaryInputContainer}>
                <Text style={styles.salaryInputOverlayText}>
                  <Text style={styles.boldText}>Booth Rent: </Text>
                  <Text
                    style={[
                      styles.boldText,
                      { color: Colors.black, fontFamily: fonts.regular },
                    ]}
                  >
                    Not more than{" "}
                  </Text>
                  <Text style={styles.boldText}>$200 / week</Text>
                </Text>
              </View>

              <View style={styles.imageRow}>
                <Image source={images.tt} style={styles.rowImage} />
                <Image source={images.tt} style={styles.rowImage} />
                <Image source={images.tt} style={styles.rowImage} />
              </View>
              <View
                style={{
                  width: wp(80),
                  borderBottomWidth: 0.5,
                  borderBottomColor: Colors.temp,
                  marginVertical: hp(5),
                }}
              />
              <View style={styles.buttonRow}>
                <TouchableOpacity onPress={() => clickLike(card)}>
                  <Image
                    source={images.bk}
                    style={styles.im}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => rightMove()}>
                  <Image
                    source={images.like}
                    style={[styles.im, { width: wp(15), height: wp(15) }]}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => leftMove()}>
                  <Image
                    source={images.x}
                    style={styles.im}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
              {cardmove > 0 ? (
                <Image
                  source={images.right}
                  style={{
                    width: wp(28.5),
                    height: wp(9.5),
                    top: hp(1),
                    left: wp(3),
                    position: "absolute",
                  }}
                  resizeMode="contain"
                />
              ) : null}
              {cardmove < 0 ? (
                <Image
                  source={images.left}
                  style={{
                    width: wp(28.5),
                    height: wp(9.5),
                    top: hp(1),
                    right: wp(3),
                    position: "absolute",
                  }}
                  resizeMode="contain"
                />
              ) : null}
            </View>
          )}
          cardIndex={0}
          backgroundColor={"#f0f0f0"}
          stackSize={3}
          marginTop={hp(0)}
          cardVerticalMargin={hp(4)}
          swipeAnimationDuration={500}
          verticalSwipe={false}
          onSwipedLeft={() => setcardmove(0)}
          onSwipedRight={() => setcardmove(0)}
          onSwiping={(txt) => setcardmove(txt)}
          onSwipedAborted={() => setcardmove(0)}
        />
      </View>
    </View>
  );
};
export default Finder;

const styles = StyleSheet.create({
  salaryInputOverlayText: {
    textAlign: "center",
    fontSize: 14,
    color: "#333",
  },
  right: {
    width: wp(26),
    height: hp(4),
    padding: wp(5),
    alignSelf: "flex-start",
  },
  boldText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: Colors.main,
  },
  highlightText: {
    fontWeight: "bold",
    color: "#AF9C80",
  },
  salaryInputContainer: {
    alignSelf: "flex-start",
    width: "100%",
    position: "relative",
    marginTop: 20,
    marginBottom: 15,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#FAF8F7",
    paddingTop: Platform.OS == "ios" ? hp(0) : hp(5),
  },

  im: {
    width: wp(12),
    height: wp(12),
  },
  headerContainer: {
    // paddingBottom: hp('2%'),
  },

  header: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    color: Colors.black,
    textAlign: "center",
  },

  subHeader: {
    fontSize: 14,
    color: Colors.temp,
    textAlign: "center",
    fontFamily: fonts.medium,
  },

  SwiperStyle: {
    backgroundColor: "#FAF8F7",
  },

  setview: {
    backgroundColor: "#FAF8F7",
  },

  card: {
    borderRadius: wp("4%"),
    alignItems: "center",
    backgroundColor: "white",
    paddingTop: hp("5%"),
    paddingBottom: Platform.OS == "ios" ? hp(2) : hp(5),
    elevation: 5,
  },

  profilePic: {
    width: wp("35%"),
    height: wp("35%"),
    borderRadius: wp("15%"),
  },

  cardText: {
    fontSize: 24,
    fontFamily: fonts.semibold,
    textAlign: "center",
    color: Colors.black,
  },

  userType: {
    fontSize: 16,
    textAlign: "center",
    fontFamily: fonts.regular,
    marginVertical: hp("0.5%"),
    color: Colors.black,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: hp("2%"),
  },
  locationText: {
    fontSize: wp("4%"),
    marginLeft: wp("1%"),
  },

  imageRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: "100%",
  },
  rowImage: {
    width: wp("26%"),
    height: wp("26%"),
    borderRadius: 8,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    // marginTop: hp('5'),
    width: "100%",
    paddingHorizontal: wp("14%"),
    alignItems: "center",
  },
  iconButton: {
    width: wp("15%"),
    height: wp("15%"),
    borderRadius: wp("7.5%"),
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  crossButton: {
    backgroundColor: "#AF9C80",
    width: wp("16%"),
    height: wp("16%"),
    borderRadius: wp("8%"),
  },
  refreshButton: {
    backgroundColor: "#B6B6C2",
    width: wp("10%"),
    height: wp("10%"),
    borderRadius: wp("5%"),
  },
  likeButton: {
    backgroundColor: "#524532",
    width: wp("16%"),
    height: wp("16%"),
    borderRadius: wp("8%"),
  },
  top: {
    position: "absolute",
    left: 0,
  },
});
