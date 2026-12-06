import axios from "axios";

export const register = async (username, email, password) => {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/auth/register",
      {
        username,
        email,
        password,
      },
      {
        withCredentials: true,
      },
    );
  } catch (error) {
    console.log(error);
  }
};

export const login = async (email, password) => {
  try {
    const response = await axios.post(
      "http://localhost:3000/api/auth/login",
      {
        email,
        password,
      },
      {
        withCredentials: true,
      },
    );
  } catch (error) {
    console.log(error);
  }
};
