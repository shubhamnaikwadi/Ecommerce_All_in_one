import { useEffect } from "react";
import { useAppSelector } from "../../../store/store"
import useCustomNavigate from "../../../hooks/useCustomNavigate";
import SignupPage from "../presentation/SignupPage";

const SignupPageContainer = () => {
    const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);
    const navigate = useCustomNavigate();
    useEffect(()=>{
         if(isLoggedIn){
            navigate("/", true);
        }
    },[isLoggedIn])

    return (
        <SignupPage />
    )
}

export default SignupPageContainer;