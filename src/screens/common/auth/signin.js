import React, {useContext, useState} from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Colors, {images, fonts} from '../../../constant';
import Button from '../../../component/button';
import {AppContext} from '../../../context/AppContext';

const Signin = ({navigation, route}) => {
  const {login, state} = useContext(AppContext);
  const user = route.params?.type;
  console.log(state.role);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const validateEmail = email => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleLogin = async () => {
    console.log('{email, password}', {email, password});

    if (validateEmail(email) && password) {
      try {
        const response = await fetch(
          'http://192.168.241.86:8000/api/users/login',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({email, password}),
          },
        );

        if (response.ok) {
          const responseData = await response.json();

          login({
            user: responseData.user,
            role: responseData.role,
            token: responseData.token,
          });

          navigation.navigate(
            responseData.role === 'professional' ? 'probottomtab' : 'bottomtab',
          );
        } else {
          const errorData = await response.json();
          alert(`Login failed: ${errorData.message}`);
        }
      } catch (error) {
        console.error('Login error:', error);
        alert('An error occurred during login. Please try again later.');
      }
    } else {
      alert('Please enter a valid email and password');
    }
  };

  return (
    <View style={[styles.container, {flex: 1}]}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
        }}>
        <Text style={styles.titleText}>Sign In</Text>
        <Text style={styles.signinsubHeadingText}>
          Hi, Welcome back, you’ve been missed
        </Text>

        <View
          style={[
            styles.inputContainer,
            emailFocused ? styles.focusedContainer : null,
          ]}>
          <Icon
            name="email"
            size={20}
            color={emailFocused ? '#AF9C80' : 'gray'}
            style={styles.iconStyle}
          />
          <TextInput
            style={styles.input}
            onChangeText={setEmail}
            value={email}
            placeholder="Email Address"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#888"
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
          />
          {email && validateEmail(email) && (
            <View style={styles.validIconContainer}>
              <Icon name="check" size={20} color="white" />
            </View>
          )}
        </View>

        <View
          style={[
            styles.inputContainer,
            passwordFocused ? styles.focusedContainer : null,
          ]}>
          <Icon
            name="lock"
            size={20}
            color={passwordFocused ? '#AF9C80' : 'gray'}
            style={styles.iconStyle}
          />
          <TextInput
            style={styles.input}
            onChangeText={setPassword}
            value={password}
            placeholder="Password"
            secureTextEntry={!passwordFocused}
            placeholderTextColor="#888"
            onFocus={() => setPasswordFocused(true)}
            onBlur={() => setPasswordFocused(false)}
          />
          <TouchableOpacity
            onPress={() => setPasswordFocused(!passwordFocused)}>
            <Icon
              name={passwordFocused ? 'visibility-off' : 'visibility'}
              size={20}
              color={passwordFocused ? '#AF9C80' : 'gray'}
            />
          </TouchableOpacity>
        </View>
        <Text
          style={styles.forgetPassword}
          onPress={() => navigation.navigate('forgotfirst')}>
          Forget Password?
        </Text>

        <Button
          text="Sign In"
          top="6"
          // mov={handleLogin}
          mov={() =>
            navigation.navigate(
              state.role == 'professional' ? 'probottomtab' : 'bottomtab',
            )
          }
        />
        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.socialLoginText}>Or sign in with</Text>
          <View style={styles.divider} />
        </View>

        <View style={styles.otherlogin}>
          <TouchableOpacity>
            <Image
              source={images.google}
              resizeMode="contain"
              style={styles.icn}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image
              source={images.facebook}
              resizeMode="contain"
              style={styles.icn}
            />
          </TouchableOpacity>
          <TouchableOpacity>
            <Image
              source={images.apple}
              resizeMode="contain"
              style={styles.icn}
            />
          </TouchableOpacity>
        </View>
        <Text style={styles.lasttxt}>
          Don't have an account? {''}
          <Text
            style={styles.lasttxt2}
            onPress={() => navigation.navigate('signup')}>
            Sign up?
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default Signin;

const styles = StyleSheet.create({
  validIconContainer: {
    width: wp('6%'),
    height: wp('6%'),
    backgroundColor: '#AF9C80',
    borderRadius: wp('3%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  signinsubHeadingText: {
    fontSize: 16, // Responsive font size
    color: Colors.temp,
    textAlign: 'center',
    marginBottom: hp('8%'),
  },
  container: {
    backgroundColor: '#FAF8F7',
    alignItems: 'center',
    justifyContent: 'center',
    padding: wp('5%'),
  },
  imageStyle: {
    width: wp('70%'),
    height: hp('35%'),
    resizeMode: 'contain',
  },
  titleText: {
    marginVertical: hp('1'),
    fontSize: 24,
    fontFamily: fonts.semibold,
    color: Colors.black,
    textAlign: 'center',
  },

  inputContainer: {
    backgroundColor: 'white',
    flexDirection: 'row',
    alignItems: 'center',
    width: wp('90%'),
    marginBottom: hp('2%'),
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: wp(2),
    borderRadius: wp(3),
  },
  focusedContainer: {
    borderColor: '#AF9C80',
    borderWidth: 2,
  },
  iconStyle: {
    marginRight: wp('1.5%'),
  },
  input: {
    flex: 1,
    fontSize: 14,
  },
  forgetPassword: {
    alignSelf: 'flex-end',
    color: Colors.black,
    fontSize: 12,
    fontFamily: fonts.regular,
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: wp('90%'),
    marginTop: hp('2%'),
    marginHorizontal: wp('5%'),
  },
  socialLoginText: {
    marginHorizontal: wp('2.5%'),
    color: Colors.temp,
    fontSize: 12,
    fontFamily: fonts.regular,
  },
  divider: {
    flex: 1,
    height: 0.5,
    backgroundColor: Colors.temp,
  },
  otherlogin: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp(8),
    marginBottom: hp(4),
  },
  lasttxt: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: '#6A6A6A',
    textAlign: 'center',
  },
  lasttxt2: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: '#AF9C80',
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  icn: {
    width: wp(13),
    height: wp(13),
    marginRight: wp(3),
  },
});
