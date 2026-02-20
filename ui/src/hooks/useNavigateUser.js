import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setApp } from "../store/actions/appActions";

const useNavigateUser = (userDetails) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return function userNavigationHandler() {
    try {
      // Check if userDetails are missing, redirect to login
      if (!userDetails) {
        navigate("/login", { replace: true });
        return;
      }

      // Navigate based on user role
      if (userDetails.is_staff) {
        dispatch(setApp(null)); // Reset app state if needed
        navigate("/users", { replace: true });
      } else {
        navigate("/app"); // Redirect non-admin users to home
      }
    } catch (error) {
      // Fallback: Redirect to home page or show an error message
      navigate("/app", { replace: true });
    }
  };
};

export default useNavigateUser;
