import { useState } from 'react'
import useCustomNavigate from '../../../hooks/useCustomNavigate'
import { useAppDispatch } from '../../../store/store';
import { useLocation } from 'react-router-dom';
import { ROUTE_PATHS, type LoginFormFields } from '../../../constants';
import AuthService from '../../../utilityServices/authServices/AuthService';
import ApiError from '../../../apis/apiError';
import { logIn } from '../../../store/AuthSlice';
import Login from './Login';
import ForgotPasswordModalContainer from '../../../modals/forgotpasswordmodal/container/ForgotPasswordModalContainer';

function LoginContainer() {
    const navigate = useCustomNavigate();
    const dispatch = useAppDispatch();
    const location = useLocation();
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [isForgotPasswordModalShown, setIsForgotPasswordModalShown] = useState(false);
    const loginClickHandler = async (inputData : LoginFormFields) =>{
        setIsLoading(true);
        setErrorMessage("");

        const response = await AuthService.loginService(inputData.email, inputData.password );
        setIsLoading(false);

        if(response instanceof ApiError){
            setErrorMessage(response.errorResponse?.message || response.errorMessage);
        }else{
            dispatch(logIn(response.user));
            const previousRoute = location.state?.previousRoute;

            if(previousRoute){
                navigate(previousRoute,true)
            } else {
                navigate("/");
            }

        }
    }
     const googleLoginClickHandler = () => {
    window.location.href = `${import.meta.env.VITE_SERVER_URI}${AuthService.GOOGLE_LOGIN_REDIRECT_URL}`;
  };

  /* navigating to /signup */
  const signupClickHandler = () => {
    navigate(ROUTE_PATHS.signup);
  };

  const toggleForgotPasswordModal = () => {
    setIsForgotPasswordModalShown((prev) => !prev);
  };

  return (
    <>
     {isForgotPasswordModalShown && (
        <ForgotPasswordModalContainer hideModal={toggleForgotPasswordModal} />
      )}
      <Login
        loginClickHandler={loginClickHandler}
        googleLoginClickHandler={googleLoginClickHandler}
        signupClickHandler={signupClickHandler}
        forgotPasswordClickHandler={toggleForgotPasswordModal}
        isLoading={isLoading}
        apiError={errorMessage}
      />
    </>
  )
}

export default LoginContainer
