import React, { useState } from "react";
import { Box, Typography, Paper, IconButton, Button, Divider, Stack, useTheme } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { increaseQuantity, decreseQuantity, removeFromCart, clearCart } from "../redux/cartSlice";
import DialogBox from "../components/DailogBox";
import toast from "react-hot-toast";

export default function Cart() {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const cartItems = useSelector((state) => state.cart.items || []);

    const totalItems = cartItems.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    const totalPrice = cartItems
        .reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0)
        .toFixed(2);

    const handleClearCart = () => {
        dispatch(clearCart());
        setIsDialogOpen(false);
        toast.success("Cart cleared successfully");
    };

    if (cartItems.length === 0) {
        return (
            <Box sx={{ textAlign: "center", mt: 5, }}>
                <Typography variant="h5" sx={{ fontWeight: 800, color: theme.palette.text.primary }}>
                    Cart is Empty
                </Typography>

                <Typography sx={{ color: theme.palette.text.secondary, mt: 1 }}>
                    Add some products to your Cart.
                </Typography>
            </Box>
        );
    }


    return (
        <Box sx={{ px: 3, pt: 4, display: "flex", flexDirection: "column", gap: "25px" }}>

            <DialogBox
                open={isDialogOpen}
                title="Clear Cart?"
                description="Are you sure you want to clear your cart?"
                onConfirm={handleClearCart}
                onCancel={() => setIsDialogOpen(false)}
            />

            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography sx={{ fontWeight: 900, fontSize: "20px", color: theme.palette.text.primary }}>
                    My Cart
                </Typography>

                <Box sx={{ display: "flex", gap: 2 }}>
                    <Button
                        onClick={() => setIsDialogOpen(true)}
                        sx={{
                            backgroundColor: "#6366f1",
                            color: "white",
                            textTransform: "none",
                            fontWeight: "bold",
                            px: 3,
                            borderRadius: "8px",
                            "&:hover": { backgroundColor: "#4f46e5" }
                        }}
                    >
                        Clear Cart
                    </Button>
                    <Button
                        onClick={() => navigate(-1)}
                        sx={{
                            backgroundColor: "#6366f1",
                            color: "white",
                            textTransform: "none",
                            fontWeight: "bold",
                            px: 3,
                            borderRadius: "8px",
                            "&:hover": { backgroundColor: "#4f46e5" }
                        }}
                    >
                        Back
                    </Button>
                </Box>
            </Box>

            <Box
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    border: isDark ? "1px solid #334155" : "1px solid #f1f5f9",
                    borderRadius: "10px",
                    padding: { xs: 2, sm: 4 },
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    boxShadow: isDark ? "0px 4px 12px rgba(0, 0, 0, 0.3)" : "0px 1px 3px rgba(0,0,0,0.05)",
                    transition: "background-color 0.3s ease",
                }}
            >
                {cartItems.map((item) => (
                    <Paper
                        key={item.id}
                        sx={{
                            p: 2,
                            borderRadius: "12px",
                            display: "flex",
                            flexDirection: { xs: "column", md: "row" },
                            alignItems: { xs: "flex-start", md: "center" },
                            justifyContent: "space-between",
                            backgroundColor: isDark ? "#1e293b" : "#ffffff",
                            border: isDark ? "1px solid #334155" : "1px solid #f1f5f9",
                            gap: { xs: 2, md: 4 },
                            boxShadow: isDark ? "0px 2px 8px rgba(0,0,0,0.2)" : "0px 1px 2px rgba(0,0,0,0.02)",
                            transition: "transform 0.2s ease, box-shadow 0.2s ease",
                            "&:hover": {
                                transform: "translateY(-1px)",
                                boxShadow: isDark ? "0px 6px 16px rgba(0,0,0,0.4)" : "0px 4px 12px rgba(0,0,0,0.04)"
                            }
                        }}
                    >
                        <Box sx={{ flexGrow: 1, minWidth: { xs: "100%", md: "200px" } }}>
                            <Typography sx={{ fontWeight: 700, color: theme.palette.text.primary }}>{item.title}</Typography>
                            <Typography sx={{ color: theme.palette.text.secondary, fontSize: "0.85rem", fontWeight: "600", mt: 0.5 }}>
                                Price: ${item.price}
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                width: { xs: "100%", md: "auto" },
                                gap: { xs: 2, sm: 6 }
                            }}
                        >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, width: "120px", justifyContent: "center" }}>
                                <IconButton
                                    size="small"
                                    onClick={() => dispatch(decreseQuantity(item.id))}
                                    sx={{ 
                                        border: isDark ? "1px solid #475569" : "1px solid #cbd5e1", 
                                        backgroundColor: isDark ? "#0f172a" : "#f8fafc",
                                        color: theme.palette.text.primary,
                                        "&:hover": { backgroundColor: isDark ? "#334155" : "#e2e8f0" }
                                    }}
                                >
                                    <RemoveIcon fontSize="small" />
                                </IconButton>
                                <Typography sx={{ fontWeight: 700, width: 24, textAlign: "center", color: theme.palette.text.primary }}>
                                    {item.quantity}
                                </Typography>
                                <IconButton
                                    size="small"
                                    onClick={() => dispatch(increaseQuantity(item.id))}
                                    sx={{ 
                                        border: isDark ? "1px solid #475569" : "1px solid #cbd5e1", 
                                        backgroundColor: isDark ? "#0f172a" : "#f8fafc",
                                        color: theme.palette.text.primary,
                                        "&:hover": { backgroundColor: isDark ? "#334155" : "#e2e8f0" }
                                    }}
                                >
                                    <AddIcon fontSize="small" />
                                </IconButton>
                            </Box>

                            <Typography sx={{ fontWeight: 700, width: "90px", textAlign: "right", color: theme.palette.text.primary }}>
                                ${(item.price * item.quantity).toFixed(2)}
                            </Typography>

                            <Box sx={{ width: "40px", display: "flex", justifyContent: "flex-end" }}>
                                <IconButton
                                    color="error"
                                    onClick={() => {
                                        dispatch(removeFromCart(item.id));
                                        toast.success("Item removed from cart");
                                    }}
                                >
                                    <DeleteIcon />
                                </IconButton>
                            </Box>
                        </Box>

                    </Paper>
                ))}

                <Paper
                    variant="outlined"
                    sx={{
                        p: 3,
                        borderRadius: "12px",
                        mt: 2,
                        backgroundColor: isDark ? "#0f172a" : "#f8fafc",
                        borderColor: isDark ? "#334155" : "#e2e8f0"
                    }}
                >
                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                        <Typography sx={{ color: theme.palette.text.secondary, fontWeight: 600, fontSize: "0.9rem" }}>Total Items</Typography>
                        <Typography sx={{ fontWeight: 700, color: theme.palette.text.primary }}>{totalItems}</Typography>
                    </Box>
                    <Divider sx={{ my: 1.5, borderColor: isDark ? "#334155" : "#cbd5e1" }} />
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                        }}
                    >
                        <Typography variant="h6" sx={{ fontWeight: 800, fontSize: "1.1rem", color: theme.palette.text.primary }}>
                            Total Price
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 800, fontSize: "1.2rem", color: theme.palette.text.primary }}>
                            ${totalPrice}
                        </Typography>
                    </Box>
                </Paper>

            </Box>
        </Box>
    );
}