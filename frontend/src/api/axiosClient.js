import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://api-gateway:8080/"
});

export const api = {

  login: async ({ username, password }) => {

    const response = await axiosClient.post(
      "/usuarios/login",
      null,
      {
        params: {
          usuario: username,
          password: password
        }
      }
    );

    return response.data;
  }

};