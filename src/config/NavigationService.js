import React, { createRef } from "react";
const navigationRef = createRef();
const navigate = (name) => {
  // navigationRef.current?.navigate(name);
  if (navigationRef.current) {
    navigationRef.current.navigate(name);
  } else {
    console.warn("Navigation not ready yet");
  }
};
const push = (name) => {
  navigationRef.current?.push(name);
};
const navigateto = (name, params) => {
  navigationRef.current?.navigate(name, { screen: params });
};
export { push, navigate, navigateto, navigationRef };
