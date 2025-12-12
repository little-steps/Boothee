import React, { Fragment, useEffect } from "react";
import { DarkTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// -------------------Onboarding------------------
import First from "../screens/common/onboarding/first";
import Second from "../screens/common/onboarding/second";
import Category from "../screens/common/auth/category";
import Signin from "../screens/common/auth/signin";
import Forgotfirst from "../screens/common/forgot/forgotfirst";
import Forgotsecond from "../screens/common/forgot/forgotsecond";
import Forgotthird from "../screens/common/forgot/forgotthird";
import Signup from "../screens/common/createaccount/signup";
import Completeprofile from "../screens/common/createaccount/completeprofile";
import Completeprofile2 from "../screens/common/createaccount/completeprofile2";
import Location from "../screens/common/createaccount/location";
import Step1 from "../screens/common/createaccount/step1";
import Step2 from "../screens/common/createaccount/step2";
import Step3 from "../screens/common/createaccount/step3";
import Bottomtab from "../component/bottomtab";
import Subscription from "../screens/common/createaccount/subscription";
import Profiledetail from "../screens/salonsuit/profiledetail";
import Request from "../screens/salonsuit/request";
import Mesg from "../screens/salonsuit/mesg";
import Privateprofile from "../screens/common/createaccount/privateprofile";
import Privateprofile2 from "../screens/common/createaccount/privateprofile2";
import Pro from "../screens/common/createaccount/pro";
import Probottomtab from "../component/probottomtab";
import Privacy from "../screens/salonsuit/privacy";
import Salonprofile from "../screens/professional/salonprofile";
import Proprofiledetail from "../screens/professional/proprofiledetail";
import Editprofile from "../screens/professional/editprofile";
import SubscriptionPlan from "../screens/salonsuit/subscription";
import PaymentSelect from "../screens/salonsuit/payment";
import Feedback from "../screens/salonsuit/feedback";
import Aboutus from "../screens/common/createaccount/aboutus";
import Seeall from "../screens/salonsuit/seeall";
import Seepro from "../screens/professional/seepro";
import Privateprofiledetail from "../screens/professional/privateprofile";
import Seeallpic from "../screens/salonsuit/seeallpic";
import Changepass from "../screens/common/changepass";
import Stepsaloon from "../screens/common/createaccount/stepsaloon";
import Maplocation from "../screens/professional/mapshow";
import ViewSaloon from "../screens/salonsuit/viewsaloon";
import Viewprivatesuit from "../screens/salonsuit/viewprivatesuit";
import Editprivateprofile from "../screens/salonsuit/editprivateprofile";
import Editsalonprofile from "../screens/salonsuit/editsalonprofile";
import Verifyemail from "../screens/common/createaccount/verifyemail";
import { useSelector } from "react-redux";
import Term from "../screens/salonsuit/term";
import Aboutapp from "../screens/salonsuit/aboutapp";
import { navigationRef } from "../config/NavigationService";
export default function index() {
  const onboard = useSelector((state) => state?.user?.onboard);
  const auth = useSelector((state) => state?.user?.auth);
  const updates = useSelector((state) => state?.user?.updates);
  const userType = useSelector((state) => state?.user?.cat);
  const tempauth = useSelector((state) => state?.user?.tempauth);
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer theme={DarkTheme} ref={navigationRef}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "fade_from_bottom",
        }}
        detachInactiveScreens={false}
      >
        {!onboard ? (
          <>
            <Stack.Screen name="first" component={First} />
            <Stack.Screen name="second" component={Second} />
          </>
        ) : null}

        {tempauth != "" && auth == "" && updates == false ? (
          <>
            <Stack.Screen name="completeprofile" component={Completeprofile} />
            <Stack.Screen
              name="completeprofile2"
              component={Completeprofile2}
            />
            <Stack.Screen name="location" component={Location} />
            <Stack.Screen name="step1" component={Step1} />
            <Stack.Screen name="step2" component={Step2} />
            <Stack.Screen name="step3" component={Step3} />
            <Stack.Screen name="privateprofile" component={Privateprofile} />
            <Stack.Screen name="privateprofile2" component={Privateprofile2} />
            <Stack.Screen name="pro" component={Pro} />
            <Stack.Screen
              name="subscriptionplan"
              component={SubscriptionPlan}
            />

            <Stack.Screen name="aboutus" component={Aboutus} />
            <Stack.Screen name="forgotfirst" component={Forgotfirst} />
            <Stack.Screen name="forgotsecond" component={Forgotsecond} />
            <Stack.Screen name="forgotthird" component={Forgotthird} />
            <Stack.Screen name="stepsaloon" component={Stepsaloon} />
            <Stack.Screen name="subscription" component={Subscription} />
            <Stack.Screen name="privacy" component={Privacy} />
          </>
        ) : null}
        {auth == "" && tempauth == "" ? (
          <>
            <Stack.Screen name="category" component={Category} />
            <Stack.Screen name="signin" component={Signin} />
            <Stack.Screen name="signup" component={Signup} />
            <Stack.Screen name="verifyemail" component={Verifyemail} />
            <Stack.Screen name="subscription" component={Subscription} />
            <Stack.Screen name="privacy" component={Privacy} />

            <Stack.Screen name="completeprofile" component={Completeprofile} />
            <Stack.Screen
              name="completeprofile2"
              component={Completeprofile2}
            />
            <Stack.Screen name="location" component={Location} />
            <Stack.Screen name="step1" component={Step1} />
            <Stack.Screen name="step2" component={Step2} />
            <Stack.Screen name="step3" component={Step3} />
            <Stack.Screen name="privateprofile" component={Privateprofile} />
            <Stack.Screen name="privateprofile2" component={Privateprofile2} />
            <Stack.Screen name="pro" component={Pro} />
            <Stack.Screen
              name="subscriptionplan"
              component={SubscriptionPlan}
            />

            <Stack.Screen name="aboutus" component={Aboutus} />
            <Stack.Screen name="forgotfirst" component={Forgotfirst} />
            <Stack.Screen name="forgotsecond" component={Forgotsecond} />
            <Stack.Screen name="forgotthird" component={Forgotthird} />
            <Stack.Screen name="stepsaloon" component={Stepsaloon} />
          </>
        ) : auth !== "" && updates == false ? (
          <>
            {userType === "professional" ? (
              <Stack.Screen name="probottomtab" component={Probottomtab} />
            ) : (
              <Stack.Screen name="bottomtab" component={Bottomtab} />
            )}

            <Stack.Screen name="profiledetail" component={Profiledetail} />
            <Stack.Screen name="request" component={Request} />
            <Stack.Screen name="mesg" component={Mesg} />
            <Stack.Screen name="privacy" component={Privacy} />
            <Stack.Screen name="salonprofile" component={Salonprofile} />
            <Stack.Screen name="editprofile" component={Editprofile} />
            <Stack.Screen name="term" component={Term} />
            <Stack.Screen name="aboutapp" component={Aboutapp} />
            <Stack.Screen
              name="proprofiledetail"
              component={Proprofiledetail}
            />
            <Stack.Screen name="paymentselect" component={PaymentSelect} />
            <Stack.Screen name="feedback" component={Feedback} />
            <Stack.Screen name="seeall" component={Seeall} />
            <Stack.Screen name="seepro" component={Seepro} />
            <Stack.Screen name="seeallpic" component={Seeallpic} />
            <Stack.Screen name="changepass" component={Changepass} />
            <Stack.Screen name="maplocation" component={Maplocation} />
            <Stack.Screen name="viewsaloon" component={ViewSaloon} />
            <Stack.Screen name="viewprivatesuit" component={Viewprivatesuit} />
            <Stack.Screen
              name="editsalonprofile"
              component={Editsalonprofile}
            />
            <Stack.Screen
              name="editprivateprofile"
              component={Editprivateprofile}
            />
            <Stack.Screen
              name="privateprofiledetail"
              component={Privateprofiledetail}
            />
            <Stack.Screen
              name="subscriptionplan"
              component={SubscriptionPlan}
            />
          </>
        ) : null}
        {updates == true ? (
          <>
            <Stack.Screen name="completeprofile" component={Completeprofile} />
            <Stack.Screen
              name="completeprofile2"
              component={Completeprofile2}
            />
            <Stack.Screen name="location" component={Location} />
            <Stack.Screen name="step1" component={Step1} />
            <Stack.Screen name="step2" component={Step2} />
            <Stack.Screen name="step3" component={Step3} />
            <Stack.Screen name="privateprofile" component={Privateprofile} />
            <Stack.Screen name="privateprofile2" component={Privateprofile2} />
            <Stack.Screen name="pro" component={Pro} />
            <Stack.Screen
              name="subscriptionplan"
              component={SubscriptionPlan}
            />
            <Stack.Screen name="aboutus" component={Aboutus} />
            <Stack.Screen name="forgotfirst" component={Forgotfirst} />
            <Stack.Screen name="forgotsecond" component={Forgotsecond} />
            <Stack.Screen name="forgotthird" component={Forgotthird} />
            <Stack.Screen name="stepsaloon" component={Stepsaloon} />
          </>
        ) : null}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
