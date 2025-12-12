import React, { useRef, useEffect, useState } from "react";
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
import Toast from "react-native-simple-toast";

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { useSelector } from "react-redux";
import {
  ProfinderApi,
  ProfinderDislikeApi,
  ProfinderLikeApi,
} from "../../../apis";
import Loader from "../../../component/loader";
import { LogoutFun } from "../../../component/logout";
const Profinder = ({ navigation }) => {
  const logout = LogoutFun();
  const userType = useSelector((state) => state?.user?.cat);
  const token = useSelector((state) => state?.user?.auth);
  const [btn, setbtn] = useState("Salons");
  const [cardIndex, setCardIndex] = useState(0);
  const [cardPIndex, setCardPIndex] = useState(0);
  const [cardmove, setcardmove] = useState(0);
  const [key, setkey] = useState(0);
  const [salon, setsalon] = useState([]);
  const [privates, setprivates] = useState([]);
  const [loding, setloding] = useState(false);
  const [isButtonSwipe, setIsButtonSwipe] = useState(false);

  // const [currentCards, setCurrentCards] = useState(cards);

  // const rightMove = () => {
  //   swiperRef.current.swipeRight();
  // };
  // const leftMove = () => {
  //   swiperRef.current.swipeLeft();
  // };
  // const clickLike = (obnew) => {
  //   // const objectToRemove = cards.find((obj) => obj.id === obnew.id);
  //   // const data = cards.filter((obj) => obj.id !== obnew.id);
  //   // data.push(objectToRemove);
  //   // setcards(data);
  //   swiperRef.current.swipeTop();
  // };
  const swiperRef = useRef(null);

  const rightMove = (card, isButtonClick = false) => {
    setloding(true);
    const data = {
      targetUserId: card.id,
    };
    ProfinderLikeApi({ token, data })
      .then((res) => {
        setloding(false);
        if (res.status == 200) {
          if (isButtonClick) {
            setIsButtonSwipe(true);
            swiperRef.current.swipeRight();
          }
        }
      })
      .catch((error) => {
        setloding(false);
        console.log(error);
      });
  };
  const leftMove = (card, isButtonClick = false) => {
    setloding(true);
    const data = {
      targetUserId: card.id,
    };
    ProfinderDislikeApi({ token, data })
      .then((res) => {
        setloding(false);
        if (res.status == 200) {
          if (isButtonClick) {
            setIsButtonSwipe(true);
            swiperRef.current.swipeLeft();
          }
        }
      })
      .catch((error) => {
        setloding(false);
        console.log(error);
      });
  };
  const clickLike = (obj) => {
    swiperRef.current.swipeTop();
  };

  useEffect(() => {
    GetProData(token);
  }, []);

  const GetProData = async (token) => {
    setloding(true);
    await ProfinderApi({ token })
      .then((res) => {
        // console.log("P00d0PP", JSON.stringify(res.data));
        setsalon(res.data?.salon);
        setprivates(res.data?.privatesuite);
        setloding(false);
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        setloding(false);
        console.log("_____error In profider Api______", error);
      });
  };
  console.log(cardIndex, "{}{}");
  return (
    <View style={styles.safeArea}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <Text style={styles.header}>Pro Finder</Text>
      <View style={styles.button}>
        <TouchableOpacity
          style={[
            styles.btn,
            { backgroundColor: btn === "Salons" ? Colors.white : null },
          ]}
          onPress={() => {
            setbtn("Salons");
          }}
        >
          <Text style={styles.btntxt}>Salons</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.btn,
            { backgroundColor: btn === "Private Suites" ? Colors.white : null },
          ]}
          onPress={() => {
            setbtn("Private Suites");
          }}
        >
          <Text style={styles.btntxt}>Private Suites</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.setview}>
        {btn == "Salons" && salon?.length > 0 && salon?.length > cardIndex ? (
          <Swiper
            key={"salon"}
            ref={swiperRef}
            cards={salon}
            style={styles.SwiperStyle}
            renderCard={(card, index) => {
              return (
                <TouchableOpacity
                  key={index}
                  style={styles.card}
                  onPress={() =>
                    navigation.navigate("salonprofile", { userId: card?.id })
                  }
                  activeOpacity={1}
                >
                  <Image
                    source={
                      card?.logo != "" ? { uri: card?.logo } : images.private
                    }
                    style={{
                      width: wp(90),
                      height: hp(30),
                      borderRadius: wp("4%"),
                    }}
                    resizeMode="cover"
                  />
                  <Image
                    source={
                      card?.logo != "" ? { uri: card?.logo } : images.salon
                    }
                    style={{
                      width: wp(25),
                      height: wp(25),
                      borderRadius: wp(13),
                      top: hp(-6),
                      alignSelf: "center",
                    }}
                    resizeMode="cover"
                  />
                  <Text style={styles.name}>{card?.name}</Text>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      top: hp(-4.3),
                    }}
                  >
                    <Icon name="location-pin" size={20} color="#524532" />
                    <Text style={styles.loc}>{card?.location}</Text>
                  </View>
                  <View>
                    <Text style={[styles.txtr, { marginBottom: hp(1) }]}>
                      <Text style={styles.txtb}>Booth Rent:</Text> Not More than
                      <Text style={styles.txtb}>
                        {" "}
                        ${card?.salaryscreenData?.boothRent}/ Month
                      </Text>
                    </Text>
                    <Text style={styles.txtr}>
                      <Text style={styles.txtb}>Commission:</Text> Not More than
                      <Text style={styles.txtb}>
                        {" "}
                        {card?.salaryscreenData?.commission}%
                      </Text>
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
                    <TouchableOpacity onPress={() => rightMove(card, true)}>
                      <Image
                        source={images.like}
                        style={[styles.im, { width: wp(15), height: wp(15) }]}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => leftMove(card, true)}>
                      <Image
                        source={images.x}
                        style={styles.im}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>
                  </View>
                  {cardmove > 0 && index === cardIndex ? (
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
                  {cardmove < 0 && index === cardIndex ? (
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
              );
            }}
            cardIndex={cardIndex}
            // infinite
            backgroundColor={"#f0f0f0"}
            // stackSize={3}
            marginTop={hp(0)}
            cardVerticalMargin={hp(3)}
            verticalSwipe={false}
            onSwipedLeft={() => {
              setcardmove(0);
              const swipedCard = salon[cardIndex]; // get card data
              if (!isButtonSwipe) {
                // Only call leftMove if it wasn't triggered by a button click
                leftMove(swipedCard);
              } else {
                // Reset the flag for next swipe
                setIsButtonSwipe(false);
              }
              setCardIndex((prev) => prev + 1);
            }}
            onSwipedRight={() => {
              setcardmove(0);
              const swipedCard = salon[cardIndex]; // get card data
              if (!isButtonSwipe) {
                // Only call rightMove if it wasn't triggered by a button click
                rightMove(swipedCard);
              } else {
                // Reset the flag for next swipe
                setIsButtonSwipe(false);
              }
              setCardIndex((prev) => prev + 1);
            }}
            onSwiping={(txt) => {
              setcardmove(txt), setkey(key + 1);
            }}
            onSwipedAborted={() => setcardmove(0)}
            // goBackToPreviousCardOnSwipeTop={true}
          />
        ) : btn != "Salons" &&
          privates?.length > 0 &&
          privates?.length > cardPIndex ? (
          <Swiper
            // key={currentCards === cards ? "public" : "private"}
            ref={swiperRef}
            cards={privates}
            style={styles.SwiperStyle}
            renderCard={(card, index) => {
              return (
                <TouchableOpacity
                  key={index}
                  style={styles.card}
                  onPress={() =>
                    navigation.navigate("privateprofiledetail", {
                      userId: card?.id,
                    })
                  }
                  activeOpacity={1}
                >
                  <Image
                    source={
                      card?.logo != "" ? { uri: card?.logo } : images.private
                    }
                    style={{
                      width: wp(90),
                      height: hp(30),
                      borderRadius: wp("4%"),
                    }}
                    resizeMode="cover"
                  />
                  <Image
                    source={
                      card?.logo != "" ? { uri: card?.logo } : images.salon
                    }
                    style={{
                      width: wp(25),
                      height: wp(25),
                      top: hp(-6),
                      alignSelf: "center",
                      borderRadius: wp(13),
                    }}
                    resizeMode="cover"
                  />
                  <Text style={styles.name}>{card?.name}</Text>
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      top: hp(-4.3),
                    }}
                  >
                    <Icon name="location-pin" size={20} color="#524532" />
                    <Text style={styles.loc}>{card?.location}</Text>
                  </View>
                  <View>
                    <Text style={[styles.txtr, { marginBottom: hp(1) }]}>
                      <Text style={styles.txtb}>Pricing: </Text>
                      <Text style={styles.txtb}>
                        {" "}
                        $ {card?.unitRentData?.unitRent}/Month
                      </Text>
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
                    <TouchableOpacity onPress={() => rightMove(card, true)}>
                      <Image
                        source={images.like}
                        style={[styles.im, { width: wp(15), height: wp(15) }]}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => leftMove(card, true)}>
                      <Image
                        source={images.x}
                        style={styles.im}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>
                  </View>
                  {cardmove > 0 && cardmove != 0 && index === cardPIndex ? (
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
                  {cardmove < 0 && cardmove != 0 && index === cardPIndex ? (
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
              );
            }}
            cardIndex={cardPIndex}
            backgroundColor={"#f0f0f0"}
            marginTop={hp(0)}
            cardVerticalMargin={hp(3)}
            verticalSwipe={false}
            onSwipedLeft={() => {
              setcardmove(0);
              const swipedCard = privates[cardPIndex];
              if (!isButtonSwipe) {
                // Only call leftMove if it wasn't triggered by a button click
                leftMove(swipedCard);
              } else {
                // Reset the flag for next swipe
                setIsButtonSwipe(false);
              }
              setCardPIndex((prev) => prev + 1);
            }}
            onSwipedRight={() => {
              setcardmove(0);
              const swipedCard = privates[cardPIndex];
              if (!isButtonSwipe) {
                // Only call rightMove if it wasn't triggered by a button click
                rightMove(swipedCard);
              } else {
                // Reset the flag for next swipe
                setIsButtonSwipe(false);
              }
              setCardPIndex((prev) => prev + 1);
            }}
            onSwiping={(txt) => {
              setcardmove(txt), setkey(key + 1);
            }}
            onSwipedAborted={() => setcardmove(0)}
            // goBackToPreviousCardOnSwipeTop={true}
          />
        ) : (
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              marginTop: hp(10),
            }}
          >
            <Image source={images.lo} resizeMode="center" style={styles.icn} />
            <Text
              style={{
                fontSize: 14,
                color: Colors.black,
                textAlign: "center",
                fontFamily: fonts.semibold,
                marginTop: hp(3),
              }}
            >
              More matches coming soon!
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: Colors.temp,
                textAlign: "center",
                fontFamily: fonts.medium,
                marginTop: hp(1.3),
              }}
            >
              Please continue to check back as Boothee grows
            </Text>
          </View>
        )}
      </View>
      <Loader status={loding} />
    </View>
  );
};
export default Profinder;

const styles = StyleSheet.create({
  icn: {
    width: wp(40),
    height: wp(40),
    borderRadius: wp(20),
    backgroundColor: "#f1ece6",
  },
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
  btn: {
    width: wp(28),
    borderRadius: wp(10),
    alignItems: "center",
    justifyContent: "center",
    height: hp(3),
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.inputback,
    borderRadius: wp(10),
    alignSelf: "center",
    justifyContent: "space-between",
    paddingVertical: wp(1),
    paddingHorizontal: wp(1),
    elevation: 3,
    marginTop: hp(2),
    marginBottom: hp(0.5),
  },
  btntxt: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: Colors.black,
  },
});
