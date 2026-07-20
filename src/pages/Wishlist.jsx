import { Box, Typography, Paper, IconButton, Button, Chip, useTheme } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeFromWishlist } from "../redux/wishlistSlice";
import { addToCart } from "../redux/cartSlice";
import toast from "react-hot-toast";

export default function Wishlist() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const wishlistItems = useSelector((state) => state.wishlist.items || []);

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
        toast.success("Product added to cart");
    };


    if (wishlistItems.length === 0) {
        return (
            <Box sx={{ textAlign: "center", mt: 5, }}>
                <Typography variant="h5" sx={{ fontWeight: 800, color: theme.palette.text.primary }}>
                    Wishlist is Empty
                </Typography>

                <Typography sx={{ color: theme.palette.text.secondary, mt: 1 }}>
                    Add some products to your wishlist.
                </Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ px: 3, pt: 4, display: "flex", flexDirection: "column", gap: "25px" }}>

            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography sx={{ fontWeight: 900, fontSize: "20px", color: theme.palette.text.primary }}>
                    Wishlist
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
                        "&:hover": {
                            backgroundColor: "#4f46e5"
                        }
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
                    padding: { xs: 2, sm: 4 },
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    boxShadow: isDark ? "0px 4px 12px rgba(0, 0, 0, 0.3)" : "0px 1px 3px rgba(0,0,0,0.05)",
                    transition: "background-color 0.3s ease",
                }}
            >
                {wishlistItems.map((product) => (
                    <Paper
                        key={product.id}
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
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                                flexGrow: 1,
                                minWidth: { xs: "100%", md: "200px" },
                                cursor: "pointer"
                            }}
                            onClick={() => navigate(`/products/${product.id}`)}
                        >
                            <Box
                                component="img"
                                src={product.thumbnail}
                                alt={product.title}
                                sx={{
                                    width: 60,
                                    height: 60,
                                    objectFit: "contain",
                                    backgroundColor: isDark ? "#0f172a" : "#f8fafc",
                                    borderRadius: "8px"
                                }}
                            />
                            <Box>
                                <Typography sx={{ fontWeight: 700, color: theme.palette.text.primary }}>{product.title}</Typography>
                                <Chip
                                    label={product.category}
                                    size="small"
                                    sx={{
                                        mt: 0.5,
                                        textTransform: "capitalize",
                                        backgroundColor: isDark ? "#334155" : "#f1f5f9",
                                        fontWeight: "600",
                                        color: isDark ? "#cbd5e1" : "#475569"
                                    }}
                                />
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                width: { xs: "100%", md: "auto" },
                                gap: { xs: 2, sm: 4 }
                            }}
                        >
                            <Typography sx={{ fontWeight: 700, width: "80px", textAlign: "right", color: theme.palette.text.primary }}>
                                ${product.price}
                            </Typography>

                            <Box sx={{ width: "50px", display: "flex", justifyContent: "center" }}>
                                <IconButton
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleAddToCart(product);
                                    }}
                                   sx={{
                                        color: "#6366f1",
                                        backgroundColor: isDark ? "#312e81" : "#f0f2ff",
                                        "&:hover": { backgroundColor: "#6366f1", color: "white" },
                                        transition: "all 0.2s ease"
                                    }}
                                    size="small"
                                >
                                    <ShoppingCartIcon fontSize="small" />
                                </IconButton>
                            </Box>

                            <Box sx={{ width: "40px", display: "flex", justifyContent: "flex-end" }}>
                                <IconButton
                                    color="error"
                                    onClick={(e) => {
                                        e.stopPropagation();

                                        dispatch(removeFromWishlist(product.id));
                                        toast.success("Removed from wishlist");
                                    }}
                                >
                                    <DeleteIcon />
                                </IconButton>
                            </Box>
                        </Box>

                    </Paper>
                ))}
            </Box>
        </Box>
    );
}