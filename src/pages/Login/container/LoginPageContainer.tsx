import React, { useEffect } from 'react'
import LoginPage from '../presentation/LoginPage'
import useCustomNavigate from '../../../hooks/useCustomNavigate';
import { useAppSelector } from '../../../store/store';

function LoginPageContainer() {
  const navigate = useCustomNavigate();
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);
  console.log("## is logged In =======>",JSON.stringify(isLoggedIn));
  useEffect(() => {
        if(isLoggedIn){
            navigate("/", false);
        }
    },  [navigate, isLoggedIn])
  return (
    <div>
      <LoginPage />
    </div>
  )
}

export default LoginPageContainer
