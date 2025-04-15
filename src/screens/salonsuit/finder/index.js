import React, { useEffect, useRef, useState } from "react";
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
import {
  ProfinderDislikeApi,
  ProfinderApi,
  ProfinderLikeApi,
} from "../../../apis";
import Loader from "../../../component/loader";
import Toast from "react-native-simple-toast";

const Finder = ({ navigation }) => {
  const userType = useSelector((state) => state?.user?.cat);
  const token = useSelector((state) => state?.user?.auth);
  const [cardIndex, setCardIndex] = useState(0);
  const [loding, setloding] = useState(false);
  const [cardmove, setcardmove] = useState(0);
  const [err, seterr] = useState("");
  const [cards, setcards] = useState([]);
  console.log(cards);
  const swiperRef = useRef(null);

  const rightMove = (card) => {
    setloding(true);
    const data = {
      targetUserId: card.id,
    };
    ProfinderLikeApi({ token, data })
      .then((res) => {
        console.log(":::", res);
        setloding(false);
        if (res.status == 200) {
          swiperRef.current.swipeRight();
          Toast.show(res.data.message);
        }
      })
      .catch((error) => {
        setloding(false);
        console.log(error);
      });
  };
  const leftMove = (card) => {
    setloding(true);
    const data = {
      targetUserId: card.id,
    };
    ProfinderDislikeApi({ token, data })
      .then((res) => {
        console.log("::000:", res);
        setloding(false);
        if (res.status == 200) {
          swiperRef.current.swipeLeft();
          Toast.show(res.data.message);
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
    const unsubscribe = navigation.addListener("focus", () => {
      GetProData(token);
    });
    return unsubscribe;
  }, []);

  const GetProData = async (token) => {
    setcards([]);
    setloding(true);
    await ProfinderApi({ token })
      .then((res) => {
        console.log("*&*&*&---", res);
        if (
          res?.data?.message !=
          "No professionals data found for the given salon or private suite."
        ) {
          console.log("first");
          setcards(res.data?.professionals);
        }
        setloding(false);
      })
      .catch((error) => {
        setloding(false);
        console.log("_____error In Home Api______", error);
      });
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
      {cards?.length > 0 ? (
        <View style={styles.setview}>
          <Swiper
            ref={swiperRef}
            cards={cards}
            style={styles.SwiperStyle}
            renderCard={(card, index) => {
              console.log("???", index, card);
              return (
                <TouchableOpacity
                  style={styles.card}
                  onPress={() =>
                    navigation.navigate("profiledetail", { userId: card?.id })
                  }
                >
                  <Image
                    source={card.logo != "" ? { uri: card?.logo } : images.psp}
                    style={styles.profilePic}
                  />
                  <Text style={styles.cardText}>{card?.name}</Text>
                  <Text style={styles.userType}>{card?.category}</Text>
                  <View style={styles.locationRow}>
                    <Icon name="location-pin" size={20} color={Colors.main} />
                    <Text style={styles.locationText}>{card?.location}</Text>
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
                    <TouchableOpacity onPress={() => rightMove(card)}>
                      <Image
                        source={images.like}
                        style={[styles.im, { width: wp(15), height: wp(15) }]}
                        resizeMode="contain"
                      />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => leftMove(card)}>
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
            backgroundColor={"#f0f0f0"}
            stackSize={3}
            infinite
            marginTop={hp(0)}
            cardVerticalMargin={hp(4)}
            swipeAnimationDuration={500}
            verticalSwipe={false}
            onSwipedLeft={() => {
              setcardmove(0);
              setCardIndex((prev) => prev + 1);
            }}
            onSwipedRight={() => {
              setcardmove(0);
              setCardIndex((prev) => prev + 1);
            }}
            onSwiping={(txt) => setcardmove(txt)}
            onSwipedAborted={() => setcardmove(0)}
            goBackToPreviousCardOnSwipeTop={true}
          />
        </View>
      ) : (
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            flex: 1,
          }}
        >
          <Text>Record Not found</Text>
        </View>
      )}
      <Loader status={loding} />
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
    borderRadius: wp("20%"),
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
    color: Colors.black,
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
