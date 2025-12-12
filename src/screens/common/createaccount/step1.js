import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Platform,
  FlatList,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import Icon1 from "react-native-vector-icons/MaterialCommunityIcons";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Colors, { images, fonts } from "../../../constant";
import { GetCategoriesApi } from "../../../apis";
import Loader from "../../../component/loader";
import { userAction } from "../../../component/redux/userdata";
import { useDispatch, useSelector } from "react-redux";
import Toast from "react-native-simple-toast";

const Step1 = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state?.user?.userdata);
  const userType = useSelector((state) => state?.user?.cat);
  const reduxct = userData?.userInformation?.categoriesId;
  const arrayw = reduxct?.split(",").map(Number);
  const [allsel, setallsel] = useState(false);
  const codeData = route.params?.routingData;
  const dataos = [
    {
      id: 269,
      name: "Admin",
      parentId: null,
      createdAt: "2024-12-06T18:33:41.619Z",
      updatedAt: "2024-12-06T18:33:41.619Z",
      subcategories: [
        {
          id: 270,
          name: "Receptionist",
          parentId: 269,
          createdAt: "2024-12-06T18:33:41.623Z",
          updatedAt: "2024-12-06T18:33:41.623Z",
        },
        {
          id: 271,
          name: "Floor Manager",
          parentId: 269,
          createdAt: "2024-12-06T18:33:41.623Z",
          updatedAt: "2024-12-06T18:33:41.623Z",
        },
        {
          id: 272,
          name: "Assistant",
          parentId: 269,
          createdAt: "2024-12-06T18:33:41.623Z",
          updatedAt: "2024-12-06T18:33:41.623Z",
        },
      ],
    },
    {
      id: 181,
      name: "Hairstylists",
      parentId: null,
      createdAt: "2024-12-06T18:33:41.601Z",
      updatedAt: "2024-12-06T18:33:41.601Z",
      subcategories: [
        {
          id: 193,
          name: "Texture Specialist",
          parentId: 181,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 194,
          name: "Extensions Specialist",
          parentId: 181,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 195,
          name: "Chemical Specialist",
          parentId: 181,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 196,
          name: "Bridal Hairstylist",
          parentId: 181,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 197,
          name: "Men’s Stylist",
          parentId: 181,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 198,
          name: "Natural Hair Stylist",
          parentId: 181,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 190,
          name: "Colorist",
          parentId: 181,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 191,
          name: "Stylist",
          parentId: 181,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 192,
          name: "Updo Specialist",
          parentId: 181,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
      ],
    },
    {
      id: 182,
      name: "Barbers",
      parentId: null,
      createdAt: "2024-12-06T18:33:41.601Z",
      updatedAt: "2024-12-06T18:33:41.601Z",
      subcategories: [
        {
          id: 199,
          name: "Traditional Barber",
          parentId: 182,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 200,
          name: "Fade Specialist",
          parentId: 182,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 201,
          name: "Beard Specialist",
          parentId: 182,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 202,
          name: "Clipper Cut Specialist",
          parentId: 182,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 203,
          name: "Hair Tattoo Artist",
          parentId: 182,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 204,
          name: "Hot Towel Shave Specialist",
          parentId: 182,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 205,
          name: "Modern Barber",
          parentId: 182,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
      ],
    },
    {
      id: 183,
      name: "Tattoo Artists",
      parentId: null,
      createdAt: "2024-12-06T18:33:41.601Z",
      updatedAt: "2024-12-06T18:33:41.601Z",
      subcategories: [
        {
          id: 206,
          name: "Black and Grey Specialist",
          parentId: 183,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 207,
          name: "Color Tattoo Artist",
          parentId: 183,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 208,
          name: "Realism Artist",
          parentId: 183,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 209,
          name: "Traditional Tattoo Artist",
          parentId: 183,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 210,
          name: "Neo-Traditional Artist",
          parentId: 183,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 211,
          name: "Japanese Tattoo Artist",
          parentId: 183,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 212,
          name: "Portrait Artist",
          parentId: 183,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 213,
          name: "Biomechanical Artist",
          parentId: 183,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 214,
          name: "Watercolor Tattoo Artist",
          parentId: 183,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 215,
          name: "Dotwork Artist",
          parentId: 183,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 216,
          name: "Geometric Tattoo Artist",
          parentId: 183,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 217,
          name: "Minimalist Tattoo Artist",
          parentId: 183,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
      ],
    },
    {
      id: 184,
      name: "Estheticians",
      parentId: null,
      createdAt: "2024-12-06T18:33:41.601Z",
      updatedAt: "2024-12-06T18:33:41.601Z",
      subcategories: [
        {
          id: 218,
          name: "Facialist",
          parentId: 184,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 219,
          name: "Acne Specialist",
          parentId: 184,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 220,
          name: "Waxing Specialist",
          parentId: 184,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 221,
          name: "Microdermabrasion Specialist",
          parentId: 184,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 222,
          name: "Chemical Peel Specialist",
          parentId: 184,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 223,
          name: "Laser Technician",
          parentId: 184,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 224,
          name: "Anti-Aging Specialist",
          parentId: 184,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 225,
          name: "Body Treatment Specialist",
          parentId: 184,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 226,
          name: "Brow and Lash Specialist",
          parentId: 184,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 227,
          name: "Holistic Esthetician",
          parentId: 184,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
      ],
    },
    {
      id: 185,
      name: "Nail Technicians",
      parentId: null,
      createdAt: "2024-12-06T18:33:41.601Z",
      updatedAt: "2024-12-06T18:33:41.601Z",
      subcategories: [
        {
          id: 228,
          name: "Manicurist",
          parentId: 185,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 229,
          name: "Pedicurist",
          parentId: 185,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 230,
          name: "Gel Nail Specialist",
          parentId: 185,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 231,
          name: "Acrylic Nail Specialist",
          parentId: 185,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 232,
          name: "Nail Art Specialist",
          parentId: 185,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 233,
          name: "Natural Nail Care Specialist",
          parentId: 185,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 234,
          name: "Spa Manicurist/Pedicurist",
          parentId: 185,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 235,
          name: "Nail Extension Specialist",
          parentId: 185,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
      ],
    },
    {
      id: 186,
      name: "Makeup Artists",
      parentId: null,
      createdAt: "2024-12-06T18:33:41.601Z",
      updatedAt: "2024-12-06T18:33:41.601Z",
      subcategories: [
        {
          id: 236,
          name: "Bridal Makeup Artist",
          parentId: 186,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 237,
          name: "Editorial Makeup Artist",
          parentId: 186,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 238,
          name: "Special Effects Makeup Artist",
          parentId: 186,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 239,
          name: "Airbrush Makeup Artist",
          parentId: 186,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 240,
          name: "Celebrity Makeup Artist",
          parentId: 186,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 241,
          name: "Theatrical Makeup Artist",
          parentId: 186,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 242,
          name: "Film and TV Makeup Artist",
          parentId: 186,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 243,
          name: "Everyday Makeup Artist",
          parentId: 186,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 244,
          name: "Glam Makeup Artist",
          parentId: 186,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 245,
          name: "Cosmetic Tattoo Artist",
          parentId: 186,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
      ],
    },
    {
      id: 187,
      name: "Massage Therapists",
      parentId: null,
      createdAt: "2024-12-06T18:33:41.601Z",
      updatedAt: "2024-12-06T18:33:41.601Z",
      subcategories: [
        {
          id: 246,
          name: "Swedish Massage Therapist",
          parentId: 187,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 247,
          name: "Deep Tissue Massage Therapist",
          parentId: 187,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 248,
          name: "Sports Massage Therapist",
          parentId: 187,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 249,
          name: "Prenatal Massage Therapist",
          parentId: 187,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 250,
          name: "Reflexologist",
          parentId: 187,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 251,
          name: "Trigger Point Therapist",
          parentId: 187,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 252,
          name: "Hot Stone Massage Therapist",
          parentId: 187,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 253,
          name: "Aromatherapy Massage Therapist",
          parentId: 187,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 254,
          name: "Thai Massage Therapist",
          parentId: 187,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 255,
          name: "Myofascial Release Therapist",
          parentId: 187,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 256,
          name: "Lymphatic Drainage Therapist",
          parentId: 187,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
      ],
    },
    {
      id: 188,
      name: "Eyelash Technicians",
      parentId: null,
      createdAt: "2024-12-06T18:33:41.601Z",
      updatedAt: "2024-12-06T18:33:41.601Z",
      subcategories: [
        {
          id: 257,
          name: "Classic Lash Technician",
          parentId: 188,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 258,
          name: "Volume Lash Technician",
          parentId: 188,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 259,
          name: "Hybrid Lash Technician",
          parentId: 188,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 260,
          name: "Lash Lift and Tint Specialist",
          parentId: 188,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 262,
          name: "Lash Removal Specialist",
          parentId: 188,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 263,
          name: "Lash Health Specialist",
          parentId: 188,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 261,
          name: "Mega Volume Lash Technician",
          parentId: 188,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
      ],
    },
    {
      id: 189,
      name: "Locticians",
      parentId: null,
      createdAt: "2024-12-06T18:33:41.601Z",
      updatedAt: "2024-12-06T18:33:41.601Z",
      subcategories: [
        {
          id: 264,
          name: "Starter Loc Specialist",
          parentId: 189,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 265,
          name: "Maintenance Loctician",
          parentId: 189,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 266,
          name: "Interlocking Specialist",
          parentId: 189,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 267,
          name: "Loc Extensions Specialist",
          parentId: 189,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
        {
          id: 268,
          name: "Micro Loc Specialist",
          parentId: 189,
          createdAt: "2024-12-06T18:33:41.606Z",
          updatedAt: "2024-12-06T18:33:41.606Z",
        },
      ],
    },
  ];
  const [categoriesData, setcategoriesData] = useState(
    reduxct ? [reduxct] : dataos
  );
  const [loding, setloding] = useState(false);
  useEffect(() => {
    setTimeout(() => {
      getcat();
    }, 400);
  }, []);

  const getcat = () => {
    setloding(true);
    GetCategoriesApi({})
      .then((res) => {
        const datres = res?.data;
        setcategoriesData(datres?.categories);
        dispatch(userAction.allcatagories(datres?.categories));
        setloding(false);
      })
      .catch((error) => {
        setloding(false);
        console.log("_____error in Login Api______", error);
        seterr(error?.message);
      });
  };

  const [expandedCategory, setExpandedCategory] = useState(null);
  const [selectedCategoriesState, setSelectedCategoriesState] = useState(
    arrayw?.length > 0 ? arrayw : []
  );
  const toggleExpand = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  const handleSubcategorySelect = (subcategory) => {
    setSelectedCategoriesState((prevState) => {
      const updatedSubcategories = prevState.includes(subcategory.id)
        ? prevState.filter((id) => id !== subcategory.id) // Remove the id if already selected
        : [...prevState, subcategory.id]; // Add the id if not selected

      return updatedSubcategories;
    });
  };

  const handleContinue = () => {
    if (selectedCategoriesState.length == 0) {
      Toast.show("Please select atleast one category");
      return;
    }
    if (userType == "professional") {
      const data = selectedCategoriesState.join(",");
      const routingData = {
        ...codeData,
        categoriesId: data,
      };
      navigation.navigate("pro", { routingData });
    } else if (userType == "salon") {
      const data = selectedCategoriesState.join(",");
      const routingData = {
        ...codeData,
        categoriesId: data,
        positionsOpen: data,
      };
      navigation.navigate("privateprofile2", { routingData });
    } else {
      const data = selectedCategoriesState.join(",");
      const routingData = {
        ...codeData,
        categoriesId: data,
      };
      navigation.navigate("privateprofile2", { routingData });
      // navigation.navigate(
      //   userType == "professional"
      //     ? "pro"
      //     : userType == "salon"
      //     ? "stepsaloon"
      //     : "privateprofile"
      // );
    }
  };

  const renderSubcategories = (subcategories) => {
    const isSelected = (id) => selectedCategoriesState.includes(id);
    return subcategories.map((subcategory) => (
      <TouchableOpacity
        key={subcategory.id}
        style={[
          styles.subcategoryBox,
          isSelected(subcategory.id) ? styles.selectedSubcategoryBox : null,
        ]}
        onPress={() => handleSubcategorySelect(subcategory)}
      >
        <View style={styles.subcategoryContent}>
          <Text
            style={[
              styles.subcategoryText,
              isSelected(subcategory.id) ? { color: Colors.main } : null,
            ]}
          >
            {subcategory.name}
          </Text>
          {isSelected(subcategory.id) && (
            <Icon name="check" size={20} color={Colors.main} />
          )}
        </View>
      </TouchableOpacity>
    ));
  };

  const renderCategory = ({ item }) => {
    const hasMatchingSubcategory = item?.subcategories?.some((subcat) =>
      selectedCategoriesState.includes(subcat.id)
    );
    return (
      <View>
        <TouchableOpacity
          style={styles.box}
          onPress={() => toggleExpand(item.name)}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            {hasMatchingSubcategory && (
              <Image
                source={images.icn}
                resizeMode="contain"
                style={styles.cstyle}
              />
            )}
            <Text style={styles.btxt}>{item.name}</Text>
          </View>
          <Icon
            name={
              expandedCategory === item.name
                ? "keyboard-arrow-up"
                : "keyboard-arrow-down"
            }
            size={24}
            color="#000"
          />
        </TouchableOpacity>
        {expandedCategory === item.name && (
          <View style={styles.subcategoryContainer}>
            {renderSubcategories(item.subcategories)}
          </View>
        )}
      </View>
    );
  };
  const allseclect = async (bol) => {
    setallsel(bol);
    if (bol === false) {
      setSelectedCategoriesState([]);
    } else {
      const subcategoryIds = await categoriesData
        .flatMap((category) => category.subcategories)
        .map((subcategory) => subcategory.id);
      setSelectedCategoriesState(subcategoryIds);
    }
  };
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FAF8F7"
        translucent
        barStyle="dark-content"
      />
      <FlatList
        data={categoriesData}
        renderItem={renderCategory}
        keyExtractor={(item) => item.category}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Icon name="arrow-back" size={24} color="#000" />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Complete Profile</Text>
              <View style={{ width: 24 }} />
            </View>
            <View style={styles.barview}>
              <View
                style={[
                  styles.subbar,
                  {
                    width:
                      userType == "professional"
                        ? wp((5 / 7) * 70)
                        : wp((5 / 8) * 70),
                  },
                ]}
              />
            </View>
            <Text
              style={{
                textAlign: "right",
                marginRight: wp(10),
                marginBottom: hp(3),
                marginTop: hp(0.5),
                fontFamily: fonts.semibold,
                alignSelf: "flex-end",
              }}
            >
              {userType == "private" ? "(5/8)" : "(5/7)"}
            </Text>

            <Text style={styles.description}>
              {userType === "salon"
                ? "What are the positions currently open in your Salon"
                : userType === "professional"
                ? "Select your Expertise and Specialties."
                : "What kind of Professionals your Space can accommodate"}
            </Text>
            {userType == "private" ? (
              <View
                style={{
                  width: wp(90),
                  marginBottom: hp(2),
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: hp(1),
                }}
              >
                <TouchableOpacity onPress={() => allseclect(!allsel)}>
                  <Icon1
                    name={
                      allsel ? "checkbox-outline" : "checkbox-blank-outline"
                    }
                    size={20}
                    color={Colors.main}
                  />
                </TouchableOpacity>
                <Text
                  style={{
                    fontSize: 14,
                    fontFamily: fonts.medium,
                    color: Colors.black,
                    marginLeft: wp(2),
                  }}
                >
                  Select All
                </Text>
              </View>
            ) : null}
          </>
        }
        ListFooterComponent={
          <TouchableOpacity style={styles.button} onPress={handleContinue}>
            <Text style={styles.buttonText}>Continue</Text>
            <Icon name="navigate-next" size={25} color="white" />
          </TouchableOpacity>
        }
      />
      <Loader status={loding} />
    </View>
  );
};

export default Step1;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FAF8F7",
    flex: 1,
    paddingHorizontal: wp(5),
    paddingTop: Platform.OS === "ios" ? hp(0) : hp(5),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingBottom: hp("2%"),
  },
  btxt: {
    color: Colors.black,
    fontFamily: fonts.regular,
    fontSize: 14,
  },
  headerTitle: {
    textAlign: "center",
    color: Colors.black,
    fontFamily: fonts.medium,
    fontSize: 18,
  },
  icn: {
    width: wp(60),
    marginBottom: hp(5),
    alignSelf: "center",
  },
  description: {
    color: Colors.black,
    fontFamily: fonts.semibold,
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: wp(8),
    marginBottom: hp(3),
  },
  cstyle: {
    width: wp(5),
    height: wp(5),
    marginRight: wp(3),
  },
  box: {
    width: wp(90),
    height: hp(6),
    backgroundColor: Colors.white,
    // justifyContent: 'center',
    borderWidth: 1,
    borderColor: "#AF9C80",
    borderRadius: wp(2),
    paddingHorizontal: wp(2),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: hp(2),
  },
  subcategoryContainer: {
    paddingLeft: wp(10),
    paddingBottom: hp(2),
  },
  subcategoryBox: {
    paddingVertical: hp(1),
    backgroundColor: Colors.white,
    borderRadius: wp(2),
    borderWidth: 1,
    borderColor: "#AF9C80",
    marginBottom: hp(1),
  },
  selectedSubcategoryBox: {
    backgroundColor: Colors.white,
    borderColor: Colors.main,
  },
  subcategoryContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: wp(2),
    alignItems: "center",
  },
  subcategoryText: {
    color: Colors.black,
    fontFamily: fonts.regular,
    fontSize: 12,
  },
  button: {
    flexDirection: "row",
    width: wp("90%"),
    height: hp(6),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.main,
    borderRadius: hp("10"),
    marginVertical: hp("2"),
  },
  buttonText: {
    color: Colors.white,
    marginRight: wp("2%"),
    fontSize: 16,
    fontFamily: fonts.medium,
    letterSpacing: 1,
  },
  barview: {
    width: wp(70),
    height: hp(0.8),
    borderRadius: wp(2),
    backgroundColor: "#c7b9a3",
    alignSelf: "center",
    overflow: "hidden",
  },
  subbar: {
    width: wp(15),
    height: hp(0.8),
    borderRadius: wp(2),
    backgroundColor: "#5d503c",
    overflow: "hidden",
  },
});
