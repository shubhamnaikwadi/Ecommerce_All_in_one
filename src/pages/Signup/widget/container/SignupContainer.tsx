import { useState } from 'react'
import useCustomNavigate from '../../../../hooks/useCustomNavigate'
import { ROUTE_PATHS, type SignupFormFields } from '../../../../constants';
import AuthService from '../../../../utilityServices/authServices/AuthService';
// import { USER_ROLES } from '../../../../utilityServices/authServices/AuthTypes';
import ApiError from '../../../../apis/apiError';
import Signup from '../presentation/Signup';

function SignupContainer() {
   const navigate = useCustomNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isSignupSuccessful, setIsSignupSuccessful] = useState(false);
    const signupClickHandler = async (inputData: SignupFormFields) => {
    setError("");
    setIsLoading(true);

    const {username, email, password ,role} = inputData

    const response = await AuthService.signUp(email, username, password, role);

    setIsLoading(false);

    if(!(response instanceof ApiError)){
        setIsSignupSuccessful(true);
    }
    else{
        setError(response?.errorResponse?.message || response.errorMessage);
    }

  };

    const loginClickHandler = () => {
    navigate(ROUTE_PATHS.login, true);
  };
  return (
     <Signup
      loginClickHandler={loginClickHandler}
      signupClickHandler={signupClickHandler}
      isLoading={isLoading}
      apiError={error}
      isSignedUp={isSignupSuccessful}
    />
  )
}

export default SignupContainer
