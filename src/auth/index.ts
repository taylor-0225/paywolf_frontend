"use client"

export const getAccessToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem("sz_access_token");
  }
};

export const removeAccessTokenFromStorage = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem("sz_access_token");
  }
};

export const setAccessTokenToStorage = (accessToken: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem("sz_access_token", accessToken);
  }
};
