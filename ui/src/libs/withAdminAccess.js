import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { selectUser } from "../store/selectors/authSelectors";
import { useEffect } from "react";

const withAdminAccess = (WrappedComponent) => {
  const ComponentWithAdminAccess = () => {
    const user = useSelector(selectUser); // Get user from Redux store
    const navigate = useNavigate(); // Initialize navigation

    useEffect(() => {
      if (!user) {
        navigate("/login"); // Redirect to login if not authenticated
      } else if (!user.is_superuser) {
        navigate(-1); // Navigate back if not an admin
      }
    }, [user, navigate]);

    if (!user || !user.is_superuser) {
      return <p>Redirecting...</p>; // Show a loading message or spinner
    }

    // Render the original component if the user is an admin
    return <WrappedComponent />;
  };

  // Assign a meaningful display name for React DevTools
  ComponentWithAdminAccess.displayName = `withAdminAccess(${getDisplayName(
    WrappedComponent,
  )})`;

  return ComponentWithAdminAccess;
};

// Helper function to get the wrapped component's display name
const getDisplayName = (WrappedComponent) =>
  WrappedComponent.displayName || WrappedComponent.name || "Component";

export default withAdminAccess;
