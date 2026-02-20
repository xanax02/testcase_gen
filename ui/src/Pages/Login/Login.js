import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import { useDispatch, useSelector } from "react-redux";
import {
  setIsCancelled,
  registerUser,
  loginWithUsernamePassword,
} from "../../store/actions/authAction";
import {
  isLoggedinSelector,
  selectIsCancelled,
} from "../../store/selectors/authSelectors";
import { Field, Formik } from "formik";
import coriolisLogo1 from "../../assets/coriolis-logo1.png";
import login from "../../assets/login.png";
import googleLogin from "../../assets/google_login.png";
import "./Login.scss";
import Spinner from "../../components/common/Spinner/Spinner";
import { StyledInputField } from "../../components/common/StyledInputField/StyledInputField";
import { loginUser } from "../../constants/validationSchema";
import { Button } from "antd";
import { selectEnabledApps } from "../../store/selectors/appSelector";

const Login = () => {
  // hooks
  const isLoggedIn = useSelector(isLoggedinSelector);
  const isCancelled = useSelector((state) => selectIsCancelled(state));
  const enabled_apps = useSelector(selectEnabledApps);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingPass, setIsLoadingPass] = useState(false);
  const initialAuthValues = {
    username: "",
    password: "",
  };

  // on every refresh and auth state changed this will run
  useEffect(() => {
    if (enabled_apps != null) {
      // if only one app is there navigate to '/'
      if (isLoggedIn) {
        if (enabled_apps.length === 1) {
          navigate("/", { replace: true });
        } else {
          navigate("/app", { replace: true });
        }
      }
    } else {
      setIsLoading(false);
      setIsLoadingPass(false);
    }

    if (isCancelled) {
      setIsLoading(false);
      setIsLoadingPass(false);
      dispatch(setIsCancelled(false));
    }
    return () => {};
  }, [isLoggedIn, isCancelled, enabled_apps]);
  // google Oauth API
  const handleAuth = useGoogleLogin({
    onSuccess: (credDetails) => {
      dispatch(registerUser({ code: credDetails.code }));
      setIsLoading(true);
    },
    flow: "auth-code",
  });

  const handleSSOClick = () => {
    if (!isLoading) handleAuth();
  };

  //JSX
  return (
    <div className="container">
      <div className="aside aside__left">
        <div className="title">
          <img className="title-logo" src={coriolisLogo1} alt="img" />
          <h1 className="title-heading--first">
            Coriolis-AI <span style={{ color: "#000" }}>Lab </span>{" "}
          </h1>
        </div>
      </div>
      <div className="aside">
        <div className="login-container">
          <img className="login-image" src={login} alt="logo" />
          <p className="login-text">Login</p>
          <Formik
            fluid
            validateOnChange
            validateOnBlur
            validateOnMount
            validationSchema={loginUser}
            initialValues={initialAuthValues}
            enableReinitialize
            isInitialValid={false}
            onSubmit={(values, actions) => {
              const data = {
                ...values,
              };
              setIsLoadingPass(true);
              dispatch(loginWithUsernamePassword(data));
              actions.resetForm();
              document.activeElement.blur();
              actions.setSubmitting(false);
            }}
          >
            {({ isValid, handleChange, handleSubmit }) => (
              <>
                <Field
                  label="Username"
                  name="username"
                  type="text"
                  onChange={handleChange}
                  placeholder="Enter your Username"
                  component={StyledInputField}
                  data-testid="username"
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      document.getElementsByName("password")[0].focus();
                    }
                  }}
                />
                <Field
                  label="Password"
                  name="password"
                  type="passwordToggle"
                  onChange={handleChange}
                  placeholder="Enter your password"
                  component={StyledInputField}
                  data-testid="password"
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      handleSubmit();
                    }
                  }}
                />
                {isLoadingPass ? (
                  <div className="">
                    <Spinner small={true} />
                  </div>
                ) : (
                  <Button
                    type="primary"
                    onClick={handleSubmit}
                    disabled={!isValid}
                    className="login-btn-password"
                  >
                    Login
                  </Button>
                )}
              </>
            )}
          </Formik>

          <p className="or-text">OR</p>
          <div className="login-btn__container">
            {isLoading ? (
              <Spinner small={true} />
            ) : (
              <div className="login-btn" onClick={handleSSOClick}>
                <img src={googleLogin} />
                <p>Log In with Google</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
