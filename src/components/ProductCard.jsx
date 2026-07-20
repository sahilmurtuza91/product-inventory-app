import React from "react";
import { useNavigate } from "react-router-dom";

import { Card, CardMedia, CardContent, Typography, Box, Button, IconButton, useTheme, } from "@mui/material";
import GradeIcon from '@mui/icons-material/Grade';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { addToWishlist, removeFromWishlist } from "../redux/wishlistSlice";
import toast from "react-hot-toast";
import { red } from "@mui/material/colors";

function ProductCard({ product, onDeleteClick, isDeleting }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const wishlistItems = useSelector((state) => state.wishlist.items || []);
  const isWishlisted = wishlistItems.some((item) => item.id === product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart(product));
    toast.success("Product added to cart");
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
      toast.success("Removed from wishlist");
    } else {
      dispatch(addToWishlist(product));
      toast.success("Added to wishlist");
    }
  };

  return (
    <Card
      onClick={() => navigate(`/products/${product.id}`)}
      sx={{
        borderRadius: 4,
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.3s ease",
        height: "460px",
        width: "250px",
        display: "flex",
        flexDirection: "column",
        backgroundColor: theme.palette.background.paper,
        border: isDark ? "1px solid #334155" : "1px solid #e2e8f0",
        boxShadow: isDark ? "0px 4px 12px rgba(0, 0, 0, 0.25)" : "none",
        "&:hover": {
          boxShadow: isDark ? "0px 10px 24px rgba(0,0,0,0.5)" : "0px 10px 20px rgba(0,0,0,0.06)",
          transform: "translateY(-4px)",
        },
      }}
    >
      <Box
        sx={{
          backgroundColor: isDark ? "#0f172a" : "#f8fafc",
          p: 2,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "160px",
          minHeight: "160px",
          transition: "background-color 0.3s ease",
        }}
      >
        <CardMedia
          component="img"
          image={product.thumbnail}
          alt={product.title}
          sx={{
            height: "120px",
            objectFit: "contain",
          }}
        />
      </Box>

      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          p: 2,
          justifyContent: "space-between",
          "&:last-child": { pb: 2 }
        }}
      >
        <Box>
          <Box
            label={product.category}
            size="small"
            sx={{
              width: "fit-content",
              mb: 1,
              textTransform: "capitalize",
              backgroundColor: isDark ? "#1e293b" : "#f1f5f9",
              color: isDark ? "#cbd5e1" : "#475569",
              fontWeight: "600",
            }}
          />

          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: "bold",
              color: theme.palette.text.primary,
              lineHeight: 1.3,
              height: "42px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              mb: 1
            }}
          >
            {product.title}
          </Typography>

          <Typography
            variant="h5"
            sx={{
              color: "#6366f1",
              fontWeight: "800",
              mb: 0.5,
            }}
          >
            ${product.price}
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary, fontSize: "0.8rem", fontWeight: "500" }}>
              Stock:{" "}
              <span
                style={{
                  fontWeight: "700",
                  color: product.stock < 10 ? "#ef4444" : (isDark ? "#ffffff" : "#0f172a")
                }}
              >
                {product.stock}
              </span>
            </Typography>
            <Typography variant="body2" sx={{ color: theme.palette.text.secondary, fontSize: "0.8rem", fontWeight: "700" }}>
              <GradeIcon sx={{ color: "green", px: "2px" }} />{product.rating}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ mt: 2 }}>
          <Button
            variant="contained"
            startIcon={<ShoppingCartIcon />}
            onClick={handleAddToCart}
            fullWidth
            sx={{
              mb: 1.5,
              textTransform: "none",
              backgroundColor: "#6366f1",
              fontWeight: "bold",
              borderRadius: "8px",
              py: 1,
              "&:hover": { backgroundColor: "#4f46e5" }
            }}
          >
            Add to Cart
          </Button>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              pt: 1,
              borderTop: isDark ? "1px solid #334155" : "1px solid #f1f5f9",
            }}
          >
            <IconButton
              color={isWishlisted ? "error" : "default"}
              onClick={handleWishlist}
              size="small"
              sx={{ color: !isWishlisted && isDark ? "#94a3b8" : undefined }}
            >
              <FavoriteIcon fontSize="small" />
            </IconButton>

            <Box sx={{ display: "flex", gap: 0.5 }}>
              <IconButton
                color="warning"
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/products/${product.id}/edit`);
                }}
              >
                <EditIcon fontSize="small" />
              </IconButton>

              <IconButton
                color="error"
                size="small"
                disabled={isDeleting}
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteClick(product.id, product.title);
                }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>
        </Box>

      </CardContent>
    </Card>
  );
}

export default ProductCard;