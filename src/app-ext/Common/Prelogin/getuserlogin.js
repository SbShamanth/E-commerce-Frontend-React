import api from "../../../../src/api/axiosInstance";

const BASEURL = "https://dummyjson.com";

export const createLoginUserAPI = () => {

  return async (requestBody) => {

    return await loginUser(requestBody);
  };
};


export const loginUser = async (requestBody) => {

  try {

    const response = await api.post(
      `${BASEURL}/auth/login`,
      requestBody
    );

    return response.data;

  } catch (error) {

    throw error;
  }
};