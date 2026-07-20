import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    AppBar,
    Toolbar,
    IconButton,
    Typography,
    Box,
    Tooltip,
    Badge,
    Avatar,
    Menu,
    MenuItem,
    useTheme
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../redux/userSlice";

function TopBar({ isMobile, openSideBar, setOpenSideBar }) {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const cartitems = useSelector((state) => state.cart?.items || []);
    const wishlistItems = useSelector((state) => state.wishlist?.items || []);

    const userData = useSelector((state) => state.user?.user);
    console.log("Logged In user data: ", userData);

    const [menuAnchor, setMenuAnchor] = useState(null);
    const isMenuOpen = Boolean(menuAnchor);

    const handleAvatarClick = (event) => {
        setMenuAnchor(event.currentTarget);
    };

    const handleMenuClose = () => {
        setMenuAnchor(null);
    };

    const handleProfile = () => {
        handleMenuClose();
        navigate("/profile");
    };

    const handleLogout = () => {
        handleMenuClose();
        dispatch(logoutUser());
        navigate("/");
    };

    return (
        <AppBar
            position="static"
            elevation={0}
            sx={{
                backgroundColor: theme.palette.background.paper,
                borderBottom: isDark ? "1px solid #334155" : "1px solid #e2e8f0",
                color: theme.palette.text.primary,
                transition: "background-color 0.3s ease",
            }}
        >
            <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                    {isMobile && (
                        <IconButton
                            color="inherit"
                            aria-label="open drawer"
                            edge="start"
                            onClick={() => setOpenSideBar(!openSideBar)}
                            sx={{ mr: 2 }}
                        >
                            <MenuIcon />
                        </IconButton>
                    )}
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Tooltip title="View Cart">
                        <IconButton color="inherit" onClick={() => navigate("/cart")}>
                            <Badge badgeContent={cartitems.length} color="error">
                                <ShoppingCartIcon sx={{ color: theme.palette.text.secondary }} />
                            </Badge>
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="View Wishlist">
                        <IconButton color="inherit" onClick={() => navigate("/wishlist")}>
                            <Badge badgeContent={wishlistItems.length} color="error">
                                <FavoriteIcon sx={{ color: "#e11d48" }} />
                            </Badge>
                        </IconButton>
                    </Tooltip>

                    <Tooltip title="Account Settings">
                        <IconButton onClick={handleAvatarClick} sx={{ p: 0, ml: 1 }}>
                            <Avatar
                                src={userData?.image}
                                sx={{ width: 34, height: 32 }}
                            >
                                <AccountCircleIcon />
                            </Avatar>
                        </IconButton>
                    </Tooltip>

                    <Menu
                        anchorEl={menuAnchor}
                        open={isMenuOpen}
                        onClose={handleMenuClose}
                        disableScrollLock
                        anchorOrigin={{
                            vertical: "bottom",
                            horizontal: "right",
                        }}
                        transformOrigin={{
                            vertical: "top",
                            horizontal: "right",
                        }}
                        sx={{
                            "& .MuiPaper-root": {
                                elevation: 1,
                                backgroundColor: theme.palette.background.paper,
                                border: isDark ? "1px solid #334155" : "1px solid #e2e8f0",
                                boxShadow: isDark ? "0 4px 12px rgba(0,0,0,0.3)" : "0 4px 6px -1px rgba(0,0,0,0.05)",
                                mt: 1,
                                minWidth: 140,
                            },
                        }}
                    >
                        <MenuItem
                            onClick={handleProfile}
                            sx={{ fontSize: "0.85rem", color: theme.palette.text.primary }}
                        >
                            My Profile
                        </MenuItem>
                        <MenuItem
                            onClick={handleLogout}
                            sx={{ fontSize: "0.85rem", color: theme.palette.error.main, fontWeight: "bold" }}
                        >
                            Logout
                        </MenuItem>
                    </Menu>
                </Box>
            </Toolbar>
        </AppBar>
    );
}

export default TopBar;
