import { create } from "zustand";
import axios from "axios";

const useAuthStore = create((set, get) => ({
  loggedIn: false,
  username: "",
  token: "",
  userId: "",

  initAuth: () => {
    if (typeof window !== "undefined") {
      set({
        loggedIn:
          typeof window !== "undefined"
            ? window.localStorage.getItem("loggedIn") == "true" || false
            : false,
        username:
          typeof window !== "undefined"
            ? window.localStorage.getItem("username") || ""
            : "",
        token:
          typeof window !== "undefined"
            ? window.localStorage.getItem("token") || ""
            : "",
        userId:
          typeof window !== "undefined"
            ? window.localStorage.getItem("userId") || ""
            : "",
      });
    }
  },
  login: (username, token, userId) => {
    localStorage.setItem("loggedIn", true);
    localStorage.setItem("username", username);
    localStorage.setItem("token", token);
    localStorage.setItem("userId", userId);
    set({ loggedIn: true, username, userId, token });
  },

  logout: () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("username");
    localStorage.removeItem("token");
    localStorage.removeItem("userId");

    set({ loggedIn: false, username: "", userId: "", token: "" });
  },

  checkToken: async () => {
    const token = get().token;
    console.log("token", token);
    if (!token) {
      console.log("issue 1");
      get().logout();
      return false;
    }
    try {
      const response = await axios.get("/api/login", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.data.success) {
        console.log("issue 2");
        get().logout();
        return false;
      }
    } catch (error) {
      console.log("issue 3", error);
      get().logout();
      return false;
    }
  },
}));

export default useAuthStore;
