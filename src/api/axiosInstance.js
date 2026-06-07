import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
});


// REQUEST INTERCEPTOR
// automatically sends access token
api.interceptors.request.use(
  (config) => {

    const token =
      localStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR
// handles expired token
api.interceptors.response.use(

  (response) => response,

  async (error) => {

    const originalRequest = error.config;

    // token expired
    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {

      originalRequest._retry = true;

      try {

        const refreshToken =
          localStorage.getItem("refreshToken");

        // call refresh API
        const response = await axios.post(
          "https://dummyjson.com/auth/refresh",
          {
            refreshToken,
          }
        );

        const newAccessToken =
          response.data.accessToken;

        // save new access token
        localStorage.setItem(
          "accessToken",
          newAccessToken
        );

        // update failed request
        originalRequest.headers.Authorization =
          `Bearer ${newAccessToken}`;

        // retry original API
        return api(originalRequest);

      } catch (refreshError) {

        // refresh token also expired
        localStorage.clear();

        window.location.href = "/login";

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;