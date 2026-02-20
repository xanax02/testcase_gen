import { redirect } from "react-router";

// const token = localStorage.getItem("token");

export const tokenLoader = () => {
  const token = sessionStorage.getItem("Token");
  if (!token) {
    return redirect("/login");
  }
  return null;
};
