import axios from "axios";

const API = axios.create({
  baseURL: "https://www.bootheesalon.com/api",
});

const LoginApi = async (payload) => {
  const request = `/auth/login`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

const SignupApi = async (payload) => {
  const request = `/auth/signup`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

const SignupOnboardApi = async (payload) => {
  const request = `/auth/onboarding`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

const SignupOnboardfinancialApi = async (payload) => {
  const request = `/auth/onboardingfinancials`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};
const SignonboardingsuitesApi = async (payload) => {
  const request = `/auth/onboardingsuites`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

const AuthVerifyApi = async (payload) => {
  const request = `/auth/verify`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

const GetUserDetailsApi = async (payload) => {
  const request = `/users/get-user`;
  try {
    const response = await API.get(request, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err;
  }
};

const ForgetPassEmailSendApi = async (payload) => {
  const request = `/auth/forgot-password`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};
const ForgetResetPasswordSendApi = async (payload) => {
  const request = `/auth/reset-password`;
  // console.log(payload);
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

const ProfileChangePasswordApi = async (payload) => {
  const request = `/users/change-password`;
  try {
    const response = await API.get(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return status === 200 || status === 201 ? data : null;
  } catch (err) {
    throw err;
  }
};

const FeedbackApi = async (payload) => {
  const request = `/users/feedback`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};
const ChangePasswordApi = async (payload) => {
  const request = `/users/change-password`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};
const GetCategoriesApi = async (payload) => {
  const request = `/categories/fetch`;
  try {
    const response = await API.get(request, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err;
  }
};

const ProfessionalHomeApi = async (payload) => {
  const request = `/home/home-screen`;
  try {
    const response = await API.get(request, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err;
  }
};

const DeleteAccountApi = async (payload) => {
  const request = `/users/deleteUser`;
  try {
    const response = await API.delete(request, {
      headers: {
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err;
  }
};
const NotificationApi = async (payload) => {
  const request = `/users/notifications`;
  try {
    const response = await API.get(request, {
      headers: {
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    console.log("0---00000", response);
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response;
  }
};

const ProfinderLikeApi = async (payload) => {
  const request = `/users/profinder/like`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};
const ProfinderDislikeApi = async (payload) => {
  const request = `/users/profinder/dislike`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

const SubmitDocumentApi = async (payload) => {
  // console.log(payload.data);
  const request = `/auth/update-user-images`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err;
  }
};
const UpdateTokenApi = async (payload) => {
  const request = `/users/apptoken`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

const GetUserProfileDetailsApi = async (payload) => {
  console.log(payload);
  const request = `/users/user-profile/${payload.id}`;
  try {
    const response = await API.get(request, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    // console.log(":::", status);
    return status === 200 || status === 201 ? data : null;
  } catch (err) {
    throw err?.response?.data;
  }
};

const GetUserLatLongHomeAPI = async (payload) => {
  const request = `/users/search-by-coordinates`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};
const ProfinderApi = async (payload) => {
  const request = `/home/pro-finder`;
  try {
    const response = await API.get(request, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err;
  }
};

const GetAllThreadsApi = async (payload) => {
  const request = `/chats/${payload.id}/threads`;
  try {
    const response = await API.get(request, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err;
  }
};

const GetAllChatsApi = async (payload) => {
  const request = `/chats/${payload.id}/messages`;
  try {
    const response = await API.get(request, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err;
  }
};

const BlockUserApi = async (payload) => {
  const request = `/users/block-user`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};
const ReportUserApi = async (payload) => {
  const request = `/users/report-user`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

const UpdateUserData = async (payload) => {
  const request = `/users/update-user`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    console.log(err);
    throw err?.response?.data;
  }
};

const ChatImageAPI = async (payload) => {
  const request = `/chats/upload-chat-image`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    const { data, status } = response;
    return status === 200 || status === 201 ? data : null;
  } catch (err) {
    throw err?.response?.data;
  }
};
const UpdateProfilePorfolioAPI = async (payload) => {
  const request = `/users/update-portfolio`;
  console.log(JSON.stringify(payload));
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err;
  }
};

const toggleNotification = async (payload) => {
  const request = `/users/toggle-notification`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return status === 200 || status === 201 ? data : null;
  } catch (err) {
    throw err?.response?.data;
  }
};

const FilterApi = async (payload) => {
  const request = `/users/filter?roleId=${payload?.data?.roleId}&categoryIds=${payload?.data?.categoryIds}&location=${payload?.data?.location}`;

  try {
    const response = await API.get(request, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};
const SearchAPi = async (payload) => {
  const request = `/home/search?roleId=${payload?.data?.roleId}&keyword=${payload?.data?.keyword}`;
  try {
    const response = await API.get(request, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response;
  }
};

const SubcriptionAPI = async (payload) => {
  const request = `/subscriptions/subscription`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};
const SubcriptionDeleteAPI = async (payload) => {
  const request = `/subscriptions/subscription/${payload?.id}`;
  try {
    const response = await API.delete(request, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${payload.token}`,
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

const SendOtpNext = async (payload) => {
  const request = `/auth/send-otp`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

const VerifyOtpNext = async (payload) => {
  const request = `/auth/verify-otp`;
  try {
    const response = await API.post(request, payload.data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

const allreadmesg = async (payload) => {
  console.log("---8888888", payload);
  const request = `/users/mark-read/${payload?.id}`;
  try {
    const response = await API.post(
      request,
      {},
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${payload.token}`,
        },
      }
    );
    const { data, status } = response;
    return {
      data,
      status,
    };
  } catch (err) {
    throw err?.response?.data;
  }
};

export {
  SendOtpNext,
  VerifyOtpNext,
  LoginApi,
  SignupApi,
  SignupOnboardApi,
  SignupOnboardfinancialApi,
  AuthVerifyApi,
  GetUserDetailsApi,
  ForgetPassEmailSendApi,
  ForgetResetPasswordSendApi,
  ProfileChangePasswordApi,
  FeedbackApi,
  ChangePasswordApi,
  GetCategoriesApi,
  ProfessionalHomeApi,
  DeleteAccountApi,
  NotificationApi,
  ProfinderLikeApi,
  ProfinderDislikeApi,
  SubmitDocumentApi,
  UpdateTokenApi,
  GetUserProfileDetailsApi,
  SignonboardingsuitesApi,
  GetUserLatLongHomeAPI,
  ProfinderApi,
  GetAllThreadsApi,
  GetAllChatsApi,
  ReportUserApi,
  BlockUserApi,
  UpdateUserData,
  ChatImageAPI,
  UpdateProfilePorfolioAPI,
  toggleNotification,
  SearchAPi,
  FilterApi,
  SubcriptionAPI,
  SubcriptionDeleteAPI,
  allreadmesg,
};
