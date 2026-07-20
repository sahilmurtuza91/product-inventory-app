import React, { Children } from "react";
import { createBrowserRouter } from "react-router-dom";

import MainContainer from "./layout/MainContainer";
import AuthContainer from "./layout/AuthContainer";
import ProtectedRoute from "./components/ProtectedRoute";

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
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Orders from "./pages/Orders";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
    {
        path: "/",
        children: [
            {
                element: <AuthContainer />,
                children: [
                    {
                        index: true,
                        element: <Login />,
                    },
                    {
                        path: "forgot-password",
                        element: <ForgotPassword />,
                    },
                    {
                        path: "verify-otp",
                        element: <VerifyOtp />,
                    },
                    {
                        path: "reset-pssword",
                        element: <ResetPassword />
                    },
                    {
                        path: "change-password",
                        element: <ChangePassword />,
                    }
                ]
            },
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        element: <MainContainer />,
                        children: [
                            {
                                path: "dashboard",
                                element: <Dashboard />,
                            },
                            {
                                path: "products",
                                element: <ProductList />,
                            },
                            {
                                path: "products/:id",
                                element: <ProductDetails />,
                            },
                            {
                                path: "products/:id/edit",
                                element: <EditProduct />,
                            },
                            {
                                path:"product-management",
                                element:<AddProduct />,
                            },
                            {
                                path:"cart",
                                element:<Cart/>,
                            },
                            {
                                path:"Wishlist",
                                element:<Wishlist />,
                            },
                            {
                                path:"orders",
                                element:<Orders/>
                            },
                            {
                                path:"settings",
                                element:<Settings />,
                            },
                            {
                                path: "profile",
                                element: <Profile />,
                            },
                        ],
                    }
                ]
            },
            {
                path: "*",
                element: <NotFound />,
            }
        ]
    }
]);

export default router;