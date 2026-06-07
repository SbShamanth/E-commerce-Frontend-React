import { createLoginUserAPI } from "./getuserlogin";

export const useRegistrationServices = () => {

    const getUserLOginRestAPI=createLoginUserAPI()

    return {
        getUserLOginRestAPI
    };
};
