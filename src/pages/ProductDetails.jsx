import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Box, Button, Typography, Grid, Chip, Divider, CircularProgress, useTheme } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useGetProductByIdQuery } from "../features/productApi";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { addToWishlist, removeFromWishlist } from "../redux/wishlistSlice";
import toast from "react-hot-toast";

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const { data: product, isLoading, error } = useGetProductByIdQuery(id);

    const wishlistItems = useSelector((state) => state.wishlist?.items || []);
    const isWishlisted = wishlistItems.some((item) => item.id === product?.id);

    const handleAddToCart = () => {
        if (product) {
            dispatch(addToCart(product));
            toast.success(`${product.title} added to cart successfully!`);
        }
    };

    const handleWishlistToggle = () => {
        if (!product) return;
        if (isWishlisted) {
            dispatch(removeFromWishlist(product.id));
            toast.success("Removed from wishlist");
        } else {
            dispatch(addToWishlist(product));
            toast.success("Added to wishlist");
        }
    };

    if (isLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "50vh", gap: 2 }}>
                <CircularProgress size={40} sx={{ color: "#6366f1" }} />
                <Typography sx={{ color: theme.palette.text.secondary, fontWeight: "600" }}>Loading...</Typography>
            </Box>
        );
    }

    if (error || !product) {
        return (
            <Box sx={{ px: 3, pt: 4, display: "flex", flexDirection: "column", gap: "25px" }}>
                <Typography fontWeight="600">Failed to load product.</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ px: 3, pt: 4, display: "flex", flexDirection: "column", gap: "25px" }}>

            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography sx={{ fontWeight: 900, fontSize: "20px", color: theme.palette.text.primary }}>
                    Product Details
                </Typography>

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

            <Box
                sx={{
                    backgroundColor: theme.palette.background.paper,
                    border: isDark ? "1px solid #334155" : "1px solid #f1f5f9",
                    borderRadius: "10px",
                    padding: 4,
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: isDark ? "0px 4px 12px rgba(0, 0, 0, 0.3)" : "0px 1px 3px rgba(0,0,0,0.05)",
                    transition: "background-color 0.3s ease",
                }}
            >
                <Grid container spacing={4}>
                    <Grid item xs={12} md={5}>
                        <Box
                            sx={{
                                width: "100%",
                                height: { xs: 280, md: 380 },
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                backgroundColor: isDark ? "#0f172a" : "#f8fafc",
                                borderRadius: "12px",
                                overflow: "hidden",
                                border: isDark ? "1px solid #334155" : "1px solid #e2e8f0"
                            }}
                        >
                            <img
                                src={product.thumbnail || product.images?.[0]}
                                alt={product.title}
                                style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", padding: "10px" }}
                            />
                        </Box>
                    </Grid>

                    <Grid item xs={12} md={7} sx={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                        <Box>
                            <Box sx={{ display: "flex", gap: 1, mb: 1.5, flexWrap: "wrap" }}>
                                <Chip
                                    label={product.category}
                                    size="small"
                                    sx={{ 
                                        textTransform: "capitalize", 
                                        backgroundColor: isDark ? "#312e81" : "#e0e7ff", 
                                        color: isDark ? "#818cf8" : "#6366f1", 
                                        fontWeight: "700" 
                                    }}
                                />
                                <Chip
                                    label={product.stock < 10 ? `Low Stock: ${product.stock} units` : `In Stock: ${product.stock}`}
                                    size="small"
                                    color={product.stock < 10 ? "error" : "success"}
                                    sx={{ fontWeight: "700" }}
                                />
                            </Box>

                            <Typography 
                                variant="h4" 
                                sx={{ 
                                    fontWeight: "800", 
                                    color: theme.palette.text.primary, 
                                    mb: 1, 
                                    fontSize: { xs: "1.4rem", md: "1.8rem" } 
                                    }}
                                >
                                {product.title}
                            </Typography>

                            <Divider sx={{ mb: 3, borderColor: isDark ? "#334155" : "#e2e8f0" }} />

                            <Typography variant="h4" sx={{ fontWeight: "900", mb: 3, fontSize: { xs: "1.6rem", md: "2rem" } }}>
                                ${product.price}
                            </Typography>

                            <Typography variant="subtitle1" sx={{ fontWeight: "700", color: theme.palette.text.primary, mb: 1 }}>
                                Description
                            </Typography>
                            <Typography variant="body1" sx={{color: theme.palette.text.secondary,lineHeight: 1.6, mb: 4 }}>
                                {product.description}
                            </Typography>
                        </Box>

                        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", mt: "auto", width: "100%" }}>
                            <Button
                                variant="contained"
                                startIcon={<ShoppingCartIcon />}
                                onClick={handleAddToCart}
                                sx={{
                                    backgroundColor: "#6366f1",
                                    py: 1.2,
                                    px: 3,
                                    textTransform: "none",
                                    fontWeight: "bold",
                                    borderRadius: "8px",
                                    flexGrow: { xs: 1, sm: 0 },
                                    "&:hover": { backgroundColor: "#4f46e5" }
                                }}
                            >
                                Add to Cart
                            </Button>
                            <Button
                                variant="outlined"
                                startIcon={isWishlisted ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                                onClick={handleWishlistToggle}
                                sx={{
                                    borderColor: isWishlisted ? "#e11d48" : "#cbd5e1",
                                    color: isWishlisted ? "#e11d48" : "#475569",
                                    py: 1.2,
                                    px: 3,
                                    textTransform: "none",
                                    fontWeight: "bold",
                                    borderRadius: "8px",
                                    flexGrow: { xs: 1, sm: 0 },
                                    "&:hover": { borderColor: isWishlisted ? "#be123c" : "#94a3b8", backgroundColor: isWishlisted ? "#fff1f2" : "#f8fafc" }
                                }}
                            >
                                {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
            </Box>
        </Box>
    );
}