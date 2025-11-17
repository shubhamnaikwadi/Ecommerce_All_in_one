import  { forwardRef, useCallback, useEffect, useState, type ForwardedRef } from "react";
import useCustomNavigate from "../../../../hooks/useCustomNavigate";
import { useAppDispatch, useAppSelector } from "../../../../store/store";
import { type NavigationOption, ROUTE_PATHS } from "../../../../constants";
import { createSearchParams } from "react-router-dom";
import Header from "../presentation/Header";
import { getNavigationItemList } from "../../../../data/applicationData";
import AuthService from "../../../../utilityServices/authServices/AuthService";
import ApiError from "../../../../apis/apiError";
import { logIn, logOut, updateLoginCheckDone } from "../../../../store/AuthSlice";

const HeaderContainer = forwardRef(function HeaderContainer(
    _,
    ref: ForwardedRef<HTMLDivElement>
){
    const navigate = useCustomNavigate();
    const dispatch = useAppDispatch();
    
    const isLoggedIn = useAppSelector((state)=> state.auth.isLoggedIn)
    //cart slice remeber that

    const [navigationList, setNavigationList] = useState<NavigationOption[]>([]);

    const logoClickHandler = () => {
        navigate("/");
    };

   const searchHandler = (inputText: string) => {
    if (inputText) {
    //   navigate({
    //     pathname: ROUTE_PATHS.productSearch,
    //     search: createSearchParams({
    //       [QUERY_PARAMS.productNameSearch]: inputText,
    //     }).toString(),
    //   });
    console.log("hi")
    }
  };

  /* On click of cart */
  const cartClickHandler = () => {
    navigate(ROUTE_PATHS.cart);
  };

    const fetchUser = useCallback(async () => {
    /* Get current user info */
    const response = await AuthService.getCurrentUser();

    /* If the user details are returned */
    if (!(response instanceof ApiError)) {
      /* Login and store the user details */
      dispatch(logIn(response));
    } else {
      /* Logout */
      dispatch(logOut());
    }

    /* Is logged in check is done */
    dispatch(updateLoginCheckDone(true));
  }, [dispatch]);

   useEffect(() => {
    console.log("@@ inside use")
    fetchUser();
  }, [fetchUser]);

  useEffect(() => {
    setNavigationList(getNavigationItemList(isLoggedIn));
  }, [isLoggedIn]);

   return (
     <Header
      ref={ref}
      logoClickHandler={logoClickHandler}
      navItemList={navigationList}
    //   itemsInCart={userCart ? userCart.items.length : 0}
      cartClickHandler={cartClickHandler}
      searchHandler={searchHandler}
    />
  );
});

export default HeaderContainer;
