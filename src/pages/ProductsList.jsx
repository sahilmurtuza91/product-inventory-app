import {
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Box,
  Typography,
  Button,
  CircularProgress,
  Paper,
  Pagination,
  Stack,
  Divider,
  InputAdornment,
  useTheme,
  Grid,
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

import { useGetProductsQuery, useGetCategoriesQuery, useDeleteProductMutation } from "../features/productApi";
import ProductCard from "../components/ProductCard";
import Input from "../components/Input";
import DialogBox from "../components/DailogBox";
import toast from "react-hot-toast";

const PRODUCTS_PER_PAGE = 8;

export default function ProductList() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [minRating, setMinRating] = useState(0);

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);

  const [deleteTarget, setDeleteTarget] = useState(null);

  const { data: categoryData } = useGetCategoriesQuery();

  const { data, isLoading, isFetching } = useGetProductsQuery({
    limit: 100,
    skip: 0,
    search: searchText,
    category: category,
  });

  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation();
  const products = data?.products || [];

  const handleDeleteClick = (id, title) => {
    setDeleteTarget({ id, title });
  };

  const handleDelete = async () => {
    if (deleteTarget) {
      try {
        await deleteProduct(deleteTarget.id).unwrap();
        toast.success("Product removed successfully from live stock!");
      } catch (error) {
        toast.error(error?.data?.message || "Deletion failed.");
      } finally {
        setDeleteTarget(null);
      }
    }
  };

  let filteredProducts = [];
  if (products) {
    const minP = minPrice !== "" ? Number(minPrice) : 0;
    const maxP = maxPrice !== "" ? Number(maxPrice) : Infinity;

    filteredProducts = products.filter(
      (p) => p.price >= minP &&
        p.price <= maxP &&
        (p.rating || 0) >= minRating
    );

    if (sortBy === "priceLowHigh") {
      filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHighLow") {
      filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
    } else if (sortBy === "ratingHighLow") {
      filteredProducts = [...filteredProducts].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
  }

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const startOffset = (page - 1) * PRODUCTS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startOffset, startOffset + PRODUCTS_PER_PAGE);

  const menuProps = {
    PaperProps: {
      sx: {
        backgroundColor: theme.palette.background.paper,
        border: isDark ? "1px solid #334155" : "1px solid #e2e8f0",
        color: theme.palette.text.primary,
      }
    }
  };

  return (
    <Box sx={{ px: { xs: 2, sm: 3 }, pt: 4, pb: 4, display: "flex", flexDirection: "column", gap: "25px" }}>

      <DialogBox
        open={Boolean(deleteTarget)}
        title="Delete Product Stock?"
        description={"Are you sure you want to delete"}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 900,
            fontSize: { xs: "18px", sm: "20px" },
            color: theme.palette.text.primary
          }}
        >
          Products Inventory Grid
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate("/product-management")}
          sx={{
            backgroundColor: "#6366f1",
            textTransform: "none",
            fontWeight: "bold",
            borderRadius: "8px",
            px: 3,
            width: { xs: "100%", sm: "auto" },
            "&:hover": { backgroundColor: "#4f46e5" }
          }}
        >
          Add Product
        </Button>
      </Box>

      <Box
        sx={{
          backgroundColor: theme.palette.background.paper,
          border: isDark ? "1px solid #334155" : "1px solid #f1f5f9",
          borderRadius: "10px",
          padding: { xs: 2, sm: 3, md: 4 },
          display: "flex",
          flexDirection: "column",
          boxShadow: isDark ? "0px 4px 12px rgba(0, 0, 0, 0.3)" : "0px 1px 3px rgba(0,0,0,0.05)",
          transition: "background-color 0.3s ease",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: "20px",
            width: "100%",
          }}
        >
          <Box>
            <Input
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setPage(1);
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: "1.2rem" }} />
                    </InputAdornment>
                  ),
                }
              }}
            />
          </Box>

          <Box>
            <FormControl fullWidth size="small">
              <InputLabel
                id="category-label"
                sx={{ color: theme.palette.text.secondary, "&.Mui-focused": { color: "#6366f1" } }}
              >
                Category
              </InputLabel>
              <Select
                labelId="category-label"
                value={category}
                label="Category"
                MenuProps={menuProps}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setPage(1);
                }}
                sx={{
                  backgroundColor: isDark ? "#1e293b" : "#ffffff",
                  borderRadius: "8px",
                  color: theme.palette.text.primary,
                  "& fieldset": { borderColor: isDark ? "#334155" : "#cbd5e1" },
                  "&:hover fieldset": { borderColor: "#6366f1" },
                  "& .MuiSvgIcon-root": { color: isDark ? "#94a3b8" : "#64748b" }
                }}
              >
                <MenuItem value=""><em>All Categories</em></MenuItem>
                {categoryData?.map((categoryItem) => (
                  <MenuItem
                    key={categoryItem.slug || categoryItem}
                    value={categoryItem.slug || categoryItem}
                    sx={{ textTransform: "capitalize" }}
                  >
                    {categoryItem.name || categoryItem}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box>
            <FormControl fullWidth size="small">
              <InputLabel
                id="sort-label"
                sx={{ color: theme.palette.text.secondary, "&.Mui-focused": { color: "#6366f1" } }}
              >
                Sort By
              </InputLabel>
              <Select
                labelId="sort-label"
                value={sortBy}
                label="Sort By"
                MenuProps={menuProps}
                onChange={(e) => setSortBy(e.target.value)}
                sx={{
                  backgroundColor: isDark ? "#1e293b" : "#ffffff",
                  borderRadius: "8px",
                  color: theme.palette.text.primary,
                  "& fieldset": { borderColor: isDark ? "#334155" : "#cbd5e1" },
                  "&:hover fieldset": { borderColor: "#6366f1" },
                  "& .MuiSvgIcon-root": { color: isDark ? "#94a3b8" : "#64748b" }
                }}
              >
                <MenuItem value="default">Default Order</MenuItem>
                <MenuItem value="priceLowHigh">Price: Low to High</MenuItem>
                <MenuItem value="priceHighLow">Price: High to Low</MenuItem>
                <MenuItem value="ratingHighLow">Rating: High to Low</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box>
            <FormControl fullWidth size="small">
              <InputLabel
                id="rating-label"
                sx={{ color: theme.palette.text.secondary, "&.Mui-focused": { color: "#6366f1" } }}
              >
                Min Rating
              </InputLabel>
              <Select
                labelId="rating-label"
                value={minRating}
                label="Min Rating"
                MenuProps={menuProps}
                onChange={(e) => {
                  setMinRating(e.target.value);
                  setPage(1);
                }}
                sx={{
                  backgroundColor: isDark ? "#1e293b" : "#ffffff",
                  borderRadius: "8px",
                  color: theme.palette.text.primary,
                  "& fieldset": { borderColor: isDark ? "#334155" : "#cbd5e1" },
                  "&:hover fieldset": { borderColor: "#6366f1" },
                  "& .MuiSvgIcon-root": { color: isDark ? "#94a3b8" : "#64748b" }
                }}
              >
                <MenuItem value={0}>All Ratings</MenuItem>
                <MenuItem value={1}>1 to 5</MenuItem>
                <MenuItem value={2}>2 to 5</MenuItem>
                <MenuItem value={3}>3 to 5</MenuItem>
                <MenuItem value={4}>4 to 5</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box>
            <Input
              type="number"
              placeholder="Lowest Price"
              value={minPrice}
              onChange={(e) => {
                setMinPrice(e.target.value);
                setPage(1);
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <AttachMoneyIcon sx={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }
              }}
            />
          </Box>

          <Box>
            <Input
              type="number"
              placeholder="Highest Price"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value);
                setPage(1);
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <AttachMoneyIcon sx={{ color: isDark ? "#94a3b8" : "#64748b", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }
              }}
            />
          </Box>
        </Box>

        <Divider sx={{ my: 3.5, borderColor: isDark ? "#334155" : "#e2e8f0" }} />

        {isLoading || isFetching ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8, alignItems: "center", gap: 2 }}>
            <CircularProgress size={40} sx={{ color: "#6366f1" }} />
            <Typography sx={{ color: theme.palette.text.secondary, fontWeight: "600" }}>
              Refreshing Inventory Catalog...
            </Typography>
          </Box>
        ) : paginatedProducts.length === 0 ? (
          <Paper
            sx={{
              p: 5,
              textAlign: "center",
              borderRadius: "12px",
              border: isDark ? "1px dashed #475569" : "1px dashed #cbd5e1",
              backgroundColor: isDark ? "#1e293b" : "#ffffff",
              boxShadow: "none"
            }}
          >
            <Typography sx={{ color: theme.palette.text.secondary, fontWeight: "600" }}>
              No matching catalog records located.
            </Typography>
          </Paper>
        ) : (
          <Box>
            <Grid container spacing={3}>
              {paginatedProducts.map((product) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                  <ProductCard
                    product={product}
                    onDeleteClick={handleDeleteClick}
                    isDeleting={isDeleting}
                  />
                </Grid>
              ))}
            </Grid>

            {totalPages > 1 && (
              <Stack spacing={2} sx={{ mt: 6, alignItems: "center", width: "100%" }}>
                <Pagination
                  page={page}
                  count={totalPages}
                  onChange={(event, value) => setPage(value)}
                  siblingCount={0}
                  boundaryCount={1}
                  size="medium"
                  sx={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    "& .MuiPagination-ul": {
                      flexWrap: "wrap",
                      justifyContent: "center",
                      gap: { xs: "2px", sm: "4px" }
                    },
                    "& .MuiPaginationItem-root": {
                      fontWeight: "bold",
                      borderRadius: "8px",
                      color: theme.palette.text.primary,
                      minWidth: { xs: "28px", sm: "32px" },
                      height: { xs: "28px", sm: "32px" },
                      fontSize: { xs: "0.75rem", sm: "0.875rem" },
                    },
                    "& .Mui-selected": {
                      backgroundColor: "#6366f1 !important",
                      color: "white !important",
                    }
                  }}
                />
              </Stack>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
}