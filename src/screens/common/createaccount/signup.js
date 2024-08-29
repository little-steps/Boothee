import React, {useState, useContext} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  StatusBar,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Colors, {images, fonts} from '../../../constant';
import Button from '../../../component/button';
import {AppContext} from '../../../context/AppContext';

const Signup = ({navigation}) => {
  const {setSignupInfo, state, setRole} = useContext(AppContext);
  console.log(useContext(AppContext));
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [saloonName, setSaloonName] = useState('');

  const validateEmail = email => {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
  };

  const handleSignup = () => {
    if (!saloonName || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'All fields are required.');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email address.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }

    // Save the input values to the context
    setSignupInfo({
      email,
      password,
      saloonName,
      phoneNumber: '',
      location: '',
    });

    // setRole('saloon'); // Set the role as per your app logic

    // Navigate to the appropriate screen based on the role
    // navigation.navigate('completeprofile2'); // Razaq sir this is you line now the below one is mine
    navigation.navigate('aboutus');
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.titleText}>Create Account</Text>
        <Text style={styles.subtitleText}>
          Fill your information below or register with your social account
        </Text>

        <View style={styles.inputContainer}>
          <Icon name="store" size={20} color="gray" style={styles.iconStyle} />
          <TextInput
            style={styles.input}
            onChangeText={setSaloonName}
            value={saloonName}
            placeholder={`${
              state.role === 'professional'
                ? 'Full Name'
                : state.role === 'privateSuite'
                ? 'Private Suit Name'
                : ' Salon Name'
            }`}
            autoCapitalize="words"
            placeholderTextColor="#888"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="email" size={20} color="gray" style={styles.iconStyle} />
          <TextInput
            style={styles.input}
            onChangeText={setEmail}
            value={email}
            placeholder="Email Address"
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#888"
          />
          {email && validateEmail(email) && (
            <Icon name="check" size={20} color="green" />
          )}
        </View>

        <View style={styles.inputContainer}>
          <Icon name="lock" size={20} color="gray" style={styles.iconStyle} />
          <TextInput
            style={styles.input}
            onChangeText={setPassword}
            value={password}
            placeholder="Password"
            secureTextEntry={!passwordVisible}
            placeholderTextColor="#888"
          />
          <TouchableOpacity
            onPress={() => setPasswordVisible(!passwordVisible)}>
            <Icon
              name={passwordVisible ? 'visibility-off' : 'visibility'}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Icon name="lock" size={20} color="gray" style={styles.iconStyle} />
          <TextInput
            style={styles.input}
            onChangeText={setConfirmPassword}
            value={confirmPassword}
            placeholder="Confirm Password"
            secureTextEntry={!passwordVisible}
            placeholderTextColor="#888"
          />
          <TouchableOpacity
            onPress={() => setPasswordVisible(!passwordVisible)}>
            <Icon
              name={passwordVisible ? 'visibility-off' : 'visibility'}
              size={20}
              color="gray"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.switchContainer}>
          <Text style={styles.label}>
            I agree with the{' '}
            <Text style={styles.linkText}> Terms & Conditions</Text>
          </Text>
        </View>

        <Button
          text="Sign Up"
          top="2"
          // mov={handleSignup}
          mov={() => navigation.navigate('aboutus')}
        />

        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.socialLoginText}>Or sign up with</Text>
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
        <View style={styles.signInTextContainer}>
          <Text style={styles.signInPrompt}>Already have an account? </Text>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate('signin');
            }}>
            <Text style={styles.signInLink}>Sign in</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default Signup;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FAF8F7',
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: wp('5%'),
    paddingTop: hp(10),
  },

  titleText: {
    fontSize: 24,
    fontFamily: fonts.semibold,
    color: Colors.black,
    textAlign: 'center',
  },
  subtitleText: {
    fontSize: 16,
    color: Colors.temp,
    textAlign: 'center',
    marginBottom: hp('3.5%'),
    paddingHorizontal: wp('7%'),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    width: wp('90%'),
    marginBottom: hp('2%'),
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: wp(3),
    paddingHorizontal: wp(2),
    // height:hp(6)
  },
  iconStyle: {
    marginRight: wp('3%'),
  },
  input: {
    flex: 1,
    fontSize: wp('4%'),
  },

  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: wp('90%'),
    marginTop: hp('2.5%'),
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
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: hp('-1%'),
    marginBottom: hp('3%'),
    marginLeft: wp(1),
  },
  label: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: Colors.black,
  },
  linkText: {
    textDecorationLine: 'underline',
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: Colors.main,
  },
  signInTextContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp('1%'),
    marginBottom: hp('2%'),
  },
  signInPrompt: {
    fontSize: 14,
    color: Colors.temp,
    fontFamily: fonts.regular,
  },
  signInLink: {
    fontSize: wp('4%'),
    color: '#AF9C80',
    textDecorationLine: 'underline',
  },

  otherlogin: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: hp(4),
  },
  lasttxt: {
    fontSize: 14,
    color: '#6A6A6A',
    textAlign: 'center',
    fontWeight: '400',
  },
  lasttxt2: {
    fontSize: 14,
    color: '#AF9C80',
    textAlign: 'center',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  icn: {
    width: wp(13),
    height: wp(13),
    marginRight: wp(3),
  },
});
