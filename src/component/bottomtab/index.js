import { Text, View, Image, StyleSheet, Platform } from "react-native";
import React, { Component } from "react";
import Colors, { images, fonts } from "../../constant";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/Entypo";
// import {createNativeStackNavigator} from '@react-navigation/native-stack';
const Tab = createBottomTabNavigator();
// ------------------Screens----------

import Home from "../../screens/salonsuit/home";
import Chat from "../../screens/salonsuit/chats";
import Finder from "../../screens/salonsuit/finder";
import Notification from "../../screens/salonsuit/notification";
import Setting from "../../screens/salonsuit/setting";
export class Bottomtab extends Component {
  render() {
    return (
      <Tab.Navigator
        initialRouteName="home"
        screenOptions={{
          tabBarActiveTintColor: "#2299a1",
          tabBarHideOnKeyboard: true,
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
            borderTopWidth: 1,
            borderTopColor: Colors.placeholder,
            width: wp("100%"),
            backgroundColor: "#FAF8F7",
            height: Platform.OS == "ios" ? hp(5) : hp(8),
          },
        }}
      >
        <Tab.Screen
          name="home"
          component={Home}
          options={{
            tabBarLabel: "Explore",
            tabBarIcon: ({ focused }) => (
              <View style={styles.box}>
                <Image
                  source={focused ? images.a1 : images.h1}
                  resizeMode="contain"
                  style={styles.img}
                />
                <Text
                  style={{
                    marginTop: hp(0.2),

                    fontSize: 11,
                    fontFamily: focused ? fonts.semibold : fonts.regular,
                    color: focused ? "#524532" : "#000000",
                  }}
                >
                  Home
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="chat"
          component={Chat}
          options={{
            tabBarLabel: "Wishlist",
            tabBarIcon: ({ focused }) => (
              <View style={styles.box}>
                <Image
                  source={focused ? images.a2 : images.h2}
                  resizeMode="contain"
                  style={styles.img}
                />
                <Text
                  style={{
                    marginTop: hp(0.2),
                    fontSize: 11,
                    fontFamily: focused ? fonts.semibold : fonts.regular,
                    color: focused ? "#524532" : "#000000",
                  }}
                >
                  Chats
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="finder"
          component={Finder}
          options={{
            tabBarLabel: "Trips",
            tabBarIcon: ({ focused }) => (
              <View style={styles.box}>
                <Image
                  source={focused ? images.a3 : images.h3}
                  resizeMode="contain"
                  style={styles.img}
                />
                <Text
                  style={{
                    marginTop: hp(0.2),
                    fontSize: 11,
                    fontFamily: focused ? fonts.semibold : fonts.regular,
                    color: focused ? "#524532" : "#000000",
                  }}
                >
                  Pro Finder
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="notification"
          component={Notification}
          options={{
            tabBarLabel: "Chat",
            tabBarIcon: ({ focused }) => (
              <View style={styles.box}>
                <Image
                  source={focused ? images.a4 : images.h4}
                  resizeMode="contain"
                  style={styles.img}
                />
                <Text
                  style={{
                    marginTop: hp(0.2),

                    fontSize: 11,
                    fontFamily: focused ? fonts.semibold : fonts.regular,
                    color: focused ? "#524532" : "#000000",
                  }}
                >
                  Notifications
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="setting"
          component={Setting}
          options={{
            tabBarLabel: "Profile",
            tabBarIcon: ({ focused }) => (
              <View style={styles.box}>
                <Image
                  source={focused ? images.a5 : images.h5}
                  resizeMode="contain"
                  style={styles.img}
                />
                <Text
                  style={{
                    marginTop: hp(0.2),

                    fontSize: 11,
                    fontFamily: focused ? fonts.semibold : fonts.regular,
                    color: focused ? "#524532" : "#000000",
                  }}
                >
                  Settings
                </Text>
              </View>
            ),
          }}
        />
      </Tab.Navigator>
    );
  }
}

const styles = StyleSheet.create({
  img: {
    width: wp("6"),
    height: wp("6"),
    marginTop: hp(0.2),
  },
  box: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
});
export default Bottomtab;
