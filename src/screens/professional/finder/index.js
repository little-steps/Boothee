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

const Profinder = ({ navigation }) => {
  const userType = useSelector((state) => state?.user?.cat);

  const [cardmove, setcardmove] = useState(0);
  const [cards, setcards] = useState([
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

  console.log("+++++", cards);

  const swiperRef = useRef(null);

  const rightMove = () => {
    swiperRef.current.swipeRight();
  };
  const leftMove = () => {
    swiperRef.current.swipeLeft();
  };
  const clickLike = (obnew) => {
    const objectToRemove = cards.find((obj) => obj.id === obnew.id);
    const data = cards.filter((obj) => obj.id !== obnew.id);
    data.push(objectToRemove);
    setcards(data);
    swiperRef.current.swipeTop();
  };
  return (
    <View style={styles.safeArea}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <Text style={styles.header}>Pro Finder</Text>
      <Text style={styles.subHeader}>Swipe for Salons</Text>
      <View style={styles.setview}>
        <Swiper
          ref={swiperRef}
          cards={cards}
          style={styles.SwiperStyle}
          renderCard={(card) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate("salonprofile")}
              activeOpacity={1}
            >
              <Image
                source={images.private}
                style={{
                  width: wp(90),
                  height: hp(30),
                  borderRadius: wp("4%"),
                }}
                resizeMode="cover"
              />
              <Image
                source={images.salon}
                style={{
                  width: wp(25),
                  height: wp(25),
                  top: hp(-6),
                  alignSelf: "center",
                }}
                resizeMode="contain"
              />
              <Text style={styles.name}>Jenny’s Saloon</Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  top: hp(-4.3),
                }}
              >
                <Icon name="location-pin" size={20} color="#524532" />
                <Text style={styles.loc}>California</Text>
              </View>
              <View>
                <Text style={[styles.txtr, { marginBottom: hp(1) }]}>
                  <Text style={styles.txtb}>Booth Rent:</Text> Not More than
                  <Text style={styles.txtb}> $200/Week</Text>
                </Text>
                <Text style={styles.txtr}>
                  <Text style={styles.txtb}>Commission:</Text> Not More than
                  <Text style={styles.txtb}> 50%</Text>
                </Text>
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
            </TouchableOpacity>
          )}
          cardIndex={0}
          backgroundColor={"#f0f0f0"}
          stackSize={3}
          marginTop={hp(0)}
          cardVerticalMargin={hp(4)}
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
export default Profinder;

const styles = StyleSheet.create({
  name: {
    fontSize: 22,
    fontFamily: fonts.medium,
    color: Colors.black,
    top: hp(-4.6),
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    paddingHorizontal: wp("14%"),
    alignItems: "center",
  },
  loc: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: "#524532",
  },
  txtb: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: "#524532",
  },
  txtr: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: Colors.temp,
    textAlign: "center",
  },
  right: {
    width: wp(26),
    height: hp(4),
    padding: wp(5),
    alignSelf: "flex-start",
  },

  highlightText: {
    fontWeight: "bold",
    color: "#AF9C80",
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
    // paddingTop: hp('5%'),
    paddingBottom: hp(2),
    elevation: 5,
    overflow: "hidden",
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
