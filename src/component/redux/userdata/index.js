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
    notisend: true,
    userid: "",
    appledata: {},
    popme: false,
  },
  reducers: {
    updating: (state, action) => {
      let value = action.payload;
      if (value === "true") value = true;
      else if (value === "false") value = false;

      state.updates = value;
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
    enablenoti: (state, action) => {
      state.notisend = action.payload;
    },
    tempuserid: (state, action) => {
      state.userid = action.payload;
    },
    appleData: (state, action) => {
      state.appledata = action.payload;
    },
    popMesg: (state, action) => {
      state.popme = action.payload;
    },
  },
});

export const userAction = MyUserCArt.actions;

export default MyUserCArt.reducer;
