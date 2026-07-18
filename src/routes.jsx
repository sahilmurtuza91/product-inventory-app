import React, { Children } from "react";
import { createBrowserRouter } from "react-router-dom";

import MainContainer from "./layout/MainContainer";
import AuthContainer from "./layout/AuthContainer";

import Login from "./pages/auth/LoginPage";
import ForgotPassword from "./pages/auth/ForgotPasswordPage";
import VerifyOtp from "./pages/auth/VerifyOtp";
import ResetPassword from "./pages/auth/ResetPassword";
import ChangePassword from "./pages/auth/ChangePassword";

import Dashboard from "./pages/Dashboard";
import ProductList from "./pages/ProductsList";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import ProductDetails from "./pages/ProductDetails";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
    {
        path: "/",
        children:[
            {
                element: <AuthContainer />,
                children:[
                    {
                        index:true,
                        element:<Login />,
                    },
                    {
                        path:"forgot-password",
                        element:<ForgotPassword />,
                    },
                    {
                        path:"verify-otp",
                        element:<VerifyOtp />,
                    },
                    {
                        path:"reset-pssword",
                        element:<ResetPassword />
                    },
                    {
                        path:"change-password",
                        element:<ChangePassword />,
                    }
                ]
            },
            {
                element: <MainContainer />,
                children:[
                    {
                        path:"dashboard",
                        element:<Dashboard />,
                    },
                    {
                        path:"products",
                        element:<ProductList />,
                    },
                    {
                        path:"products/:id",
                        element:<ProductDetails />,
                    },
                    {
                        path:"products/:id/edit",
                        element:<EditProduct />,
                    },
                    {
                        path:"profile",
                        element:<Profile />,
                    },
                ],
            },
            {
                path:"*",
                element:<NotFound />,
            }
        ]
    }
]);

export default router;