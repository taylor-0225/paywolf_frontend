"use client"
import {createContext, ReactNode, useContext, useEffect, useState,} from "react";
import {getAccessToken, removeAccessTokenFromStorage, setAccessTokenToStorage,} from "./index";
import {Apis} from "@/api";
import {RoleEnum, User} from "@/types";

type AuthContextType = {
  loading: boolean;
  user: User | null;
  isAdmin: boolean;
  setUserInfo: (user: User) => void;
  resetUserInfo: () => void;
  reAuth: () => void;
};

const defaultContext: AuthContextType = {
  loading: true,
  user: null,
  isAdmin: false,
  setUserInfo: () => null,
  resetUserInfo: () => null,
  reAuth: () => null,
};

const AuthContext = createContext(defaultContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [reload, setReload] = useState(false);

  function reAuth() {
    setReload(!reload);
  }

  function setUserInfo(user: User) {
    // set axios header
    if (user.accessToken) {
      Apis.setAuthToken(user.accessToken);
      setAccessTokenToStorage(user.accessToken);
    }

    // set user on context
    setUser(user);
    setIsAdmin(user.role == RoleEnum.Admin || user.role == RoleEnum.Staff);
  }

  function resetUserInfo() {
    removeAccessTokenFromStorage();
    Apis.setAuthToken("");

    setUser(null);
    setIsAdmin(false);
  }

  useEffect(() => {
    const accessToken = getAccessToken();
    if (accessToken) {
      // fetch me
      Apis.me()
        .then((res) => {
          if (res.success) {
            // Success
            const user = res.data;
            setUserInfo(user);
            setLoading(false);
          } else {
            // Failed
            setUser(null);
            setLoading(false);
            removeAccessTokenFromStorage();
          }
        })
        .catch(() => {
          // Call failed
          setUser(null);
          setLoading(false);
          removeAccessTokenFromStorage();
        });
    } else {
      setLoading(false);
    }
  }, [reload]);

  const values = {
    loading,
    user,
    isAdmin,
    setUserInfo,
    resetUserInfo,
    reAuth,
  };
  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};
export const useAuthContext = () => useContext(AuthContext);
