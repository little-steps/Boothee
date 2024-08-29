import {Text, View, Image, StyleSheet} from 'react-native';
import React, {Component} from 'react';
import Colors, {images, fonts} from '../../constant';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Entypo';
const Tab = createBottomTabNavigator();

import Chat from '../../screens/salonsuit/chats';
import Notification from '../../screens/salonsuit/notification';
import Setting from '../../screens/salonsuit/setting';
import Prohome from '../../screens/professional/home';
import Profinder from '../../screens/professional/finder';
export class Probottomtab extends Component {
  render() {
    return (
      <Tab.Navigator
        initialRouteName="prohome"
        screenOptions={{
          tabBarActiveTintColor: '#2299a1',
          tabBarHideOnKeyboard: true,
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
            borderWidth: 1,
            borderColor: '#F2F2F2',
            width: wp('100%'),
            backgroundColor: 'white',
            height: hp(8),
          },
        }}>
        <Tab.Screen
          name="prohome"
          component={Prohome}
          options={{
            tabBarLabel: 'Explore',
            tabBarIcon: ({focused}) => (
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
                    color: focused ? '#524532' : '#000000',
                  }}>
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
            tabBarLabel: 'Wishlist',
            tabBarIcon: ({focused}) => (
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
                    color: focused ? '#524532' : '#000000',
                  }}>
                  Chats
                </Text>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="profinderr"
          component={Profinder}
          options={{
            tabBarLabel: 'Trips',
            tabBarIcon: ({focused}) => (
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
                    color: focused ? '#524532' : '#000000',
                  }}>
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
            tabBarLabel: 'Chat',
            tabBarIcon: ({focused}) => (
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
                    color: focused ? '#524532' : '#000000',
                  }}>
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
            tabBarLabel: 'Profile',
            tabBarIcon: ({focused}) => (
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
                    color: focused ? '#524532' : '#000000',
                  }}>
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
    width: wp('6'),
    height: wp('6'),
    marginTop: hp(0.2),
  },
  box: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
export default Probottomtab;
