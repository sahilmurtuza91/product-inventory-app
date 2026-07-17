import React, { Children } from "react";
import { createBrowserRouter } from "react-router-dom";

import MainContainer from "./components/layout/MainContainer";
import AuthContainer from "./components/layout/AuthContainer";

import Login from "./pages/auth/LoginPage";
import ForgotPassword from "./pages/auth/ForgotPasswordPage";
import VerifyOtp from "./pages/auth/VerifyOtp";
import ChangePassword from "./pages/auth/ChangePassword";

import Dashboard from "./pages/Dashboard";
import ProductList from "./pages/ProductList";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import ProductDetails from "./pages/ProductDetails";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
    {
        path: "/",
        Children:[
            {
                element: <AuthContainer />,
                Children:[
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
                        path:"change-password",
                        element:<ChangePassword />,
                    }
                ]
            },
            {
                element: <MainContainer />,
                Children:[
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