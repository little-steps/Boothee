import { createSlice } from "@reduxjs/toolkit";

const MyUserCArt = createSlice({
  name: "counter",
  initialState: {
    cat: "",
    auth: "",
    userdata: {},
  },
  reducers: {
    catagory: (state, action) => {
      state.cat = action.payload;
    },
    userauth: (state, action) => {
      state.auth = action.payload;
      state.cat = false;
    },
    userdata: (state, action) => {
      state.userdata = action.payload;
    },
  },
});

export const userAction = MyUserCArt.actions;

export default MyUserCArt;
