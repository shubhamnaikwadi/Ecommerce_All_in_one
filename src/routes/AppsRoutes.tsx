import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../Layouts/MainLayout";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import ErrorPage from "../pages/ErrorPage";
import MinimalLayout from "../Layouts/MinimalLayout";
import Checkout from "../pages/Checkout";
import HomePageContainer from "../pages/Home/container/HomePageContainer";
import { ROUTE_PATHS } from "../constants";
import LoginPageContainer from "../pages/Login/container/LoginPageContainer";
import SignupPageContainer from "../pages/Signup/container/SignupPageContainer";

const router = createBrowserRouter([
    {
        element: <MainLayout />,
        errorElement: <ErrorPage />,
        children: [
            { path: "/", element: <HomePageContainer /> },
            //   { path: "/products", element: <Products /> },
            //   { path: "/products/:id", element: <ProductDetails /> },
            //   { path: "/login", element: <Login /> },
            { path:`${ROUTE_PATHS.login}`, element: <LoginPageContainer/> },
            { path:`${ROUTE_PATHS.signup}`, element: <SignupPageContainer/> },
            { path: "*", element: <NotFound /> },
        ],



    },
    {
        element: <MinimalLayout />, // Pages without navbar/footer
        errorElement: <ErrorPage />,
        children: [
           
            //   { path: "/checkout", element: <ProtectedRoute><Checkout /></ProtectedRoute>  },
        ],
    },
])

export default function AppRoutes() {
    return <RouterProvider router={router} />
}