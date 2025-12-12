import {
  StyleSheet,
  TouchableOpacity,
  Text,
  ScrollView,
  View,
  StatusBar,
  Platform,
  TextInput,
} from "react-native";
import React, { useState } from "react";
import Icon from "react-native-vector-icons/MaterialIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import StarRating from "react-native-star-rating-widget";
import Button from "../../../component/button";
import { useSelector } from "react-redux";
import Loader from "../../../component/loader";
import Toast from "react-native-simple-toast";
import { FeedbackApi } from "../../../apis";
import { LogoutFun } from "../../../component/logout";
const Feedback = ({ navigation }) => {
  const [rating, setRating] = useState(1);
  const token = useSelector((state) => state?.user?.auth);
  const [err, seterr] = useState("");
  const [loding, setloding] = useState(false);
  const [val, setval] = useState("");
  const logout = LogoutFun();
  const validApi = () => {
    setloding(true);

    if (!val) {
      setloding(false);
      seterr("Please enter comment");
    } else {
      const data = {
        starsCount: rating,
        text: val,
      };
      FeedbackApi({ token, data })
        .then((res) => {
          setloding(false);
          if (res.status == 201) {
            Toast.show("Thanks for your Feedback");
          }
        })
        .catch((error) => {
          if (error?.message == "Invalid or expired token") {
            logout();
          }
          setloding(false);
          seterr(error?.message);
        });
    }
  };
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <ScrollView>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Provide Feedback</Text>
          <View style={{ width: 24 }} />
        </View>
        <View style={{ flex: 1, marginTop: hp(5) }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Text style={styles.des}>Select Rating</Text>
            <StarRating
              rating={rating}
              onChange={(txt) => setRating(txt)}
              starSize={25}
              rating={rating}
              starStyle={{ marginHorizontal: 2 }}
            />
          </View>
          <TextInput
            placeholder="Any Comment for us"
            style={styles.input}
            placeholderTextColor={"black"}
            multiline={true}
            value={val}
            onChangeText={(txt) => setval(txt)}
          />
          <Text
            style={{
              fontSize: 12,
              fontFamilyL: fonts.regular,
              color: "red",
              textAlign: "center",
              marginTop: hp(3),
            }}
          >
            {err}
          </Text>
          <Button text="Submit" top="2" wid="90" mov={() => validApi()} />
        </View>
      </ScrollView>
      <Loader status={loding} />
    </View>
  );
};

export default Feedback;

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
  des: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: Colors.black,
  },
  input: {
    height: hp(40),
    borderRadius: wp(3),
    borderWidth: 1,
    borderColor: Colors.placeholder,
    marginTop: hp(3),
    paddingHorizontal: wp(2),
    paddingVertical: hp(1),
    textAlignVertical: "top",
    color: "black",
  },
});
