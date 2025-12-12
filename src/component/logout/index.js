import { useDispatch } from "react-redux";
import { userAction } from "../../component/redux/userdata";
export const LogoutFun = () => {
  const dispatch = useDispatch();
  return () => {
    dispatch(userAction.userauth(""));
    dispatch(userAction.tempauth(""));
    dispatch(userAction.userdata({}));
  };
};
