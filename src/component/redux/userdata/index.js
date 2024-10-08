import { createSlice } from "@reduxjs/toolkit";

const MyUserCArt = createSlice({
  name: "counter",
  initialState: {
    tempauth: "",
    updates: false,
    onboard: false,
    cat: "",
    auth: "",
    userdata: {},
    categories: [],
  },
  reducers: {
    updating: (state, action) => {
      state.updates = action.payload;
    },
    onboarding: (state, action) => {
      state.onboard = action.payload;
    },
    catagory: (state, action) => {
      state.cat = action.payload;
    },
    userauth: (state, action) => {
      state.auth = action.payload;
    },
    tempauth: (state, action) => {
      state.tempauth = action.payload;
    },
    userdata: (state, action) => {
      state.userdata = action.payload;
    },
    allcatagories: (state, action) => {
      state.categories = action.payload;
    },
  },
});

export const userAction = MyUserCArt.actions;

export default MyUserCArt;
