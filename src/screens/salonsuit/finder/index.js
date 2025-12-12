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
  ScrollView,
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
import { LogoutFun } from "../../../component/logout";

const Finder = ({ navigation }) => {
  const logout = LogoutFun();
  const userType = useSelector((state) => state?.user?.cat);
  const token = useSelector((state) => state?.user?.auth);
  const [cardIndex, setCardIndex] = useState(0);
  const [loding, setloding] = useState(false);
  const [cardmove, setcardmove] = useState(0);
  const [err, seterr] = useState("");
  const [cards, setcards] = useState([]);
  const [isButtonSwipe, setIsButtonSwipe] = useState(false);
  const swiperRef = useRef(null);
  const allcat = useSelector((state) => state?.user?.categories);
  const rightMove = (card, isButtonClick = false) => {
    console.log("::ddd:----");
    setloding(true);
    const data = {
      targetUserId: card.id,
    };
    ProfinderLikeApi({ token, data })
      .then((res) => {
        setloding(false);
        if (isButtonClick) {
          setIsButtonSwipe(true);
          swiperRef.current.swipeRight();
        }
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        setloding(false);
        console.log(error);
      });
  };
  const leftMove = (card, isButtonClick = false) => {
    console.log("::ddd:--=====--");
    setloding(true);
    const data = {
      targetUserId: card.id,
    };
    ProfinderDislikeApi({ token, data })
      .then((res) => {
        console.log("::000:", res);
        setloding(false);
        if (isButtonClick) {
          setIsButtonSwipe(true);
          swiperRef.current.swipeLeft();
        }
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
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
        if (
          res?.data?.message !=
          "No professionals data found for the given salon or private suite."
        ) {
          const rawData = res.data?.professionals;
          const transformedData = rawData.map((item) => ({
            ...item,
            backgroundimg: item.backgroundimg
              ? item.backgroundimg.split(",").filter((img) => img.trim() !== "")
              : [],
          }));
          setcards(transformedData);
        }
        setloding(false);
      })
      .catch((error) => {
        if (error?.message == "Invalid or expired token") {
          logout();
        }
        setloding(false);
        console.log("_____error In Home Api______", error);
      });
  };

  const checkcat = (cats) => {
    const matchedCategories = allcat
      .map((category) => {
        const matchedSubcategories = category?.subcategories.filter(
          (subcategory) => cats?.includes(subcategory?.id)
        );

        if (matchedSubcategories?.length > 0) {
          return {
            category: category.name,
            subcategories: matchedSubcategories,
          };
        }
        return null;
      })
      .filter(Boolean);
    return matchedCategories[0]?.category.split(" ")[0];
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
                  <Text style={styles.desg}>{checkcat(card.categoriesId)}</Text>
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
                      <Text style={styles.boldText}>$200 / month</Text>
                    </Text>
                  </View>

                  <View style={styles.imageRow}>
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                    >
                      {card?.backgroundimg.map((img, index) => (
                        <Image
                          key={index}
                          source={{ uri: img }}
                          style={styles.rowImage}
                        />
                      ))}
                    </ScrollView>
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
            backgroundColor={"#f0f0f0"}
            stackSize={3}
            infinite
            marginTop={hp(0)}
            cardVerticalMargin={hp(4)}
            swipeAnimationDuration={500}
            verticalSwipe={false}
            onSwipedLeft={() => {
              setcardmove(0);
              const swipedCard = cards[cardIndex];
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
              const swipedCard = cards[cardIndex];
              if (!isButtonSwipe) {
                // Only call rightMove if it wasn't triggered by a button click
                rightMove(swipedCard);
              } else {
                // Reset the flag for next swipe
                setIsButtonSwipe(false);
              }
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
            marginTop: hp(10),
          }}
        >
          <Image source={images.lo} resizeMode="cover" style={styles.icn} />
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
      <Loader status={loding} />
    </View>
  );
};
export default Finder;

const styles = StyleSheet.create({
  icn: {
    width: wp(40),
    height: wp(40),
    borderRadius: wp(20),
    backgroundColor: "#f1ece6",
  },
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
    height: hp(75),
  },

  setview: {
    backgroundColor: "#FAF8F7",
  },
  desg: {
    fontSize: 16,
    color: Colors.main,
    fontFamily: fonts.medium,
    letterSpacing: 1,
    marginTop: hp(0.7),
  },
  card: {
    borderRadius: wp("4%"),
    alignItems: "center",
    backgroundColor: "white",
    paddingTop: hp("5%"),
    paddingBottom: Platform.OS == "ios" ? hp(2) : hp(5),
    elevation: 5,
    height: hp(75),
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
    marginBottom: hp("0.5%"),
  },
  locationText: {
    fontSize: wp("4%"),
    marginLeft: wp("1%"),
    color: Colors.black,
  },

  imageRow: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    width: wp(85),
  },
  rowImage: {
    width: wp("26%"),
    height: wp("26%"),
    borderRadius: wp(4),
    marginRight: wp(2.5),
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
