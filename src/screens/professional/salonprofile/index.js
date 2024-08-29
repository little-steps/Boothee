import {
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Text,
  View,
  Image,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import React, {useContext} from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Colors, {images, fonts} from '../../../constant';
import {AppContext} from '../../../context/AppContext'; // Import the AppContext
import {SwiperFlatList} from 'react-native-swiper-flatlist';

const Salonprofile = ({navigation}) => {
  const {state} = useContext(AppContext); // Access the user data from context
  console.log('state 1', state.positioneAvailable);
  console.log('state 2', state.whatWeOffer);
  const whatWeOffer = state.whatWeOffer.map(item => item.category);
  const positioneAvailable = state.whatWeOffer.map(
    item => item.positioneAvailable,
  );
  // if (!state.user) {
  //   return (
  //     <View style={styles.loadingContainer}>
  //       <ActivityIndicator size="large" color={Colors.main} />
  //       <Text style={styles.loadingText}>Loading...</Text>
  //     </View>
  //   );
  // }
  const data = [
    {
      img: images.private,
      text: 'Visit Or Tour Places',
    },
    {
      img: images.private,
    },
    {
      img: images.private,
    },
  ];
  const render = ({item}) => (
    <View style={styles.item}>
      <Image source={item.img} style={styles.imgs} resizeMode="contain" />
    </View>
  );
  return (
    <View style={styles.root}>
      <StatusBar
        backgroundColor="transparent"
        translucent={true}
        barStyle="dark-content"
      />
      <View>
        <SwiperFlatList
          autoplay
          autoplayDelay={3}
          autoplayLoop
          index={2}
          showPagination
          data={data}
          renderItem={render}
          paginationStyle={{top: hp(27)}}
          paginationStyleItem={{width: 8, height: 8, marginHorizontal: 4}}
          paginationActiveColor={Colors.main}
          paginationDefaultColor="white"
        />
        <TouchableOpacity
          style={{position: 'absolute', top: hp(3), left: wp(3)}}
          onPress={() => navigation.goBack()}>
          <Image source={images.pp} resizeMode="cover" style={styles.pp} />
        </TouchableOpacity>
      </View>
      {/* <View style={styles.header}>
        <Image source={images.private} resizeMode="cover" style={styles.img} />
        <TouchableOpacity
          style={{position: 'absolute', top: hp(3), left: wp(3)}}
          onPress={() => navigation.goBack()}>
          <Image source={images.pp} resizeMode="cover" style={styles.pp} />
        </TouchableOpacity>
      </View> */}
      <ScrollView>
        <View style={styles.container}>
          <View style={[styles.headerview, {marginBottom: hp(2)}]}>
            <View style={[styles.headerview, {justifyContent: 'flex-start'}]}>
              <Image
                source={images.salon}
                style={styles.img1}
                resizeMode="contain"
              />
              <View
                style={{
                  flexDirection: 'column',
                  marginLeft: wp(2),
                  alignItems: 'flex-start',
                }}>
                <Text style={styles.headtxt}>Saloon</Text>
                <View style={[styles.headerview, {marginTop: hp(0.5)}]}>
                  <Icon name="location-pin" size={14} color={'black'} />
                  <Text style={styles.headtxt1}>
                    {state?.location || 'Unknown Location'}
                  </Text>
                </View>
              </View>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('chat')}>
              <Image
                source={images.message}
                style={styles.message}
                resizeMode="cover"
              />
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: hp(1),
            }}>
            <Text style={styles.title}>About</Text>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <Image
                source={images.global}
                resizeMode="cover"
                style={{width: wp(4), height: wp(4), marginRight: wp(1)}}
              />

              <Text
                style={{
                  color: Colors.main,
                  fontSize: 14,
                  fontFamily: fonts.medium,
                }}>
                See on Map
              </Text>
            </View>
          </View>
          <Text style={styles.des}>
            {state?.aboutUs}
            {/* {`At ${state?.user?.saloonName}, we blend beauty with artistry. Seeking makeup artists to join our team in crafting personalized looks that leave lasting impressions.`} */}
          </Text>
          <Text style={styles.title}>Positions Available</Text>
          {positioneAvailable.map((item, index) => (
            <View key={index} style={styles.box}>
              <Text style={styles.boxtitile}>{item.category}</Text>
              {item.subcategories.map((subcategory, subIndex) => (
                <Text key={subIndex} style={styles.subcategory}>
                  {subcategory}
                </Text>
              ))}
            </View>
          ))}
          <Text style={[styles.title, {marginTop: hp(2)}]}>
            All services we offer
          </Text>
          {whatWeOffer.map((item, index) => (
            <View key={index} style={styles.box}>
              <Text style={styles.boxtitile}>{item.category}</Text>
              {item.subcategories.map((subcategory, subIndex) => (
                <Text key={subIndex} style={styles.subcategory}>
                  {subcategory}
                </Text>
              ))}
            </View>
          ))}
          <Text style={[styles.title, {marginTop: hp(2)}]}>Packages</Text>
          <View style={styles.box}>
            <Text style={styles.txtr}>
              <Text style={styles.txtb}>Booth Rent:</Text> Not More than
              <Text style={styles.txtb}> ${state?.boothRent}/Week</Text>
            </Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.txtr}>
              <Text style={styles.txtb}>Commission:</Text> Not Less than
              <Text style={styles.txtb}> {state?.commission}%</Text>
            </Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.txtr}>
              <Text style={styles.txtb}>Salary:</Text> Not Less than
              <Text style={styles.txtb}> ${state?.salary}/year</Text>
            </Text>
          </View>
          <View style={styles.box}>
            <Text style={styles.txtr}>
              <Text style={styles.txtb}>Hourly:</Text> Not Less than
              <Text style={styles.txtb}> ${state?.hourlyRate}/hour</Text>
            </Text>
          </View>
          <View style={[styles.box, {marginBottom: hp(4)}]}>
            <Text style={styles.txtr}>
              <Text style={styles.txtb}>Lease Fee:</Text> Not More than
              <Text style={styles.txtb}> ${state?.leaseFee}/Month</Text>
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default Salonprofile;

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAF8F7',
  },
  loadingText: {
    marginTop: hp(2),
    fontSize: 16,
    color: Colors.main,
    fontFamily: fonts.medium,
  },
  container: {
    marginTop: hp(2),
    paddingHorizontal: wp(5),
  },
  headerview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  img1: {
    width: wp(15),
    height: wp(15),
  },
  message: {
    width: wp(34),
    height: hp(5),
  },
  headtxt: {
    fontSize: 16,
    color: Colors.black,
    fontFamily: fonts.semibold,
  },
  headtxt1: {
    fontSize: 12,
    color: Colors.temp,
    fontFamily: fonts.medium,
  },
  root: {
    backgroundColor: '#FAF8F7',
    flex: 1,
  },
  header: {
    width: wp(100),
    height: hp(25),
  },
  img: {
    width: wp(100),
    height: hp(25),
  },
  pp: {
    width: wp(12),
    height: wp(12),
  },
  txtb: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: '#524532',
  },
  txtr: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: Colors.temp,
  },
  title: {
    fontSize: 16,
    color: Colors.black,
    fontFamily: fonts.medium,
  },
  des: {
    fontSize: 14,
    color: '#7F7F7F',
    fontFamily: fonts.regular,
    marginBottom: hp(2),
  },
  box: {
    width: wp(90),
    height: hp(6),
    borderRadius: wp(3),
    justifyContent: 'center',
    paddingHorizontal: wp(3),
    backgroundColor: Colors.white,
    marginTop: hp(2),
  },
  boxtitile: {
    fontSize: 14,
    color: Colors.black,
    fontFamily: fonts.medium,
  },
  item: {
    flex: 1,
    width: wp(100),
    justifyContent: 'center',
    alignItems: 'center',
  },
  imgs: {
    width: wp(100),
    height: hp(32),
  },
});
