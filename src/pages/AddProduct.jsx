import React, { useRef, useState } from "react";
import {
  Box,
  Typography,
  Button,
  FormControl,
  FormLabel,
  MenuItem,
  Avatar,
  IconButton,
  Tooltip,
  Stack,
  useTheme
} from "@mui/material";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Input from "../components/Input";
import { useAddProductMutation, useGetCategoriesQuery } from "../features/productApi";

const addProductValidation = Yup.object({
  title: Yup.string()
    .required("Product title is required"),
  description: Yup.string()
    .required("Description is required"),
  category: Yup.string()
    .required("Please select a category"),
  price: Yup.number()
    .typeError("Price must be a number")
    .positive("Price must be greater than 0")
    .required("Price is required"),
  stock: Yup.number()
    .typeError("Stock must be a number")
    .min(0, "Stock cannot be negative")
    .required("Stock is required!"),
  brand: Yup.string()
    .required("Brand is required!"),
  thumbnail: Yup.mixed()
    .required("Product image is required!"),
});

export default function AddProduct() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [imagePreview, setImagePreview] = useState(null);

  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const { data: categoryData } = useGetCategoriesQuery();
  const [addProduct, { isLoading }] = useAddProductMutation();

  const { register, control, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      title: "",
      description: "",
      category: "",
      price: "",
      stock: "",
      brand: "",
      thumbnail: null,
    },
    mode: "onChange",
    resolver: yupResolver(addProductValidation),
  });

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setValue("thumbnail", file, { shouldValidate: true });
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = async (values) => {
    try {
      await addProduct({
        ...values,
        price: Number(values.price),
        stock: Number(values.stock),
        thumbnail: imagePreview || "",
      }).unwrap();

      toast.success("Product added successfully");
      navigate("/products");
    } catch (error) {
      toast.error(error?.data?.message || "Failed to add product.");
    }
  };

  return (
    <Box sx={{ px: 3, pt: 4, display: "flex", flexDirection: "column", gap: "25px" }}>

      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography sx={{ fontWeight: 900, fontSize: "20px", color: theme.palette.text.primary }}>
          Add Product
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
          padding: 4,
          display: "flex",
          flexDirection: "column",
          boxShadow: isDark ? "0px 4px 12px rgba(0, 0, 0, 0.3)" : "0px 1px 3px rgba(0,0,0,0.05)",
          transition: "background-color 0.3s ease",
        }}
      >

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          style={{ display: "none" }}
        />

        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, mb: 4 }}>
          <Tooltip title="Upload Product Image">
            <IconButton
              onClick={handleImageClick}
              sx={{
                position: "relative",
                width: 100,
                height: 100,
                backgroundColor: isDark ? "#1e293b" : "#f0f2f5",
                borderRadius: "50%",
                overflow: "hidden",
                border: errors.thumbnail ? "2px solid #ef4444" : isDark ? "1px dashed #475569" : "1px dashed #cbd5e1",
                "&:hover": {
                  backgroundColor: isDark ? "#334155" : "#e2e8f0",
                  "& .camera-overlay": { opacity: 1 }
                },
              }}
            >
              <Avatar
                src={imagePreview || ""}
                alt="Product Preview"
                sx={{ width: "100%", height: "100%", position: "absolute", borderRadius: "50%" }}
              />

              <Box
                className="camera-overlay"
                sx={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  backgroundColor: "rgba(0, 0, 0, 0.4)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "white",
                  opacity: 0,
                  transition: "opacity 0.2s ease-in-out",
                  zIndex: 2
                }}
              >
                <PhotoCameraIcon sx={{ fontSize: "1.8rem" }} />
              </Box>
            </IconButton>
          </Tooltip>
          {errors.thumbnail && (
            <Typography variant="caption" sx={{ color: "#ef4444", fontWeight: "500", mt: 0.5, pl: 0.5 }}>
              {errors.thumbnail.message}
            </Typography>
          )}
        </Box>

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr", lg: "1fr 1fr" },
              gap: 3,
              w: "100%",
              mb: 4
            }}
          >
            <FormControl>
              <FormLabel htmlFor="title" sx={{ mb: 0.5, fontWeight: "600", fontSize: "0.85rem", color: theme.palette.text.secondary }}>
                Product Title
              </FormLabel>
              <Input
                id="title"
                placeholder="Enter Product Title"
                error={Boolean(errors.title)}
                helperText={errors.title?.message}
                {...register("title")}
              />
            </FormControl>

            <FormControl>
              <FormLabel htmlFor="category" sx={{ mb: 0.5, fontWeight: "600", fontSize: "0.85rem", color: theme.palette.text.secondary }}>
                Category
              </FormLabel>
              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <Input
                    select
                    {...field}
                    id="category"
                    error={Boolean(errors.category)}
                    helperText={errors.category?.message}
                  >
                    {categoryData?.map((category) => (
                      <MenuItem
                        key={category.slug || category}
                        value={category.slug ? category.slug : category}
                        sx={{ textTransform: "capitalize" }}>
                        {category.name || category}
                      </MenuItem>
                    ))}
                  </Input>
                )}
              />
            </FormControl>

            <FormControl>
              <FormLabel htmlFor="brand" sx={{ mb: 0.5, fontWeight: "600", fontSize: "0.85rem", color: theme.palette.text.secondary }}>
                Brand Name
              </FormLabel>
              <Input
                id="brand"
                placeholder="Enter Brand Name"
                error={Boolean(errors.brand)}
                helperText={errors.brand?.message}
                {...register("brand")}
              />
            </FormControl>

            <FormControl>
              <FormLabel htmlFor="price" sx={{ mb: 0.5, fontWeight: "600", fontSize: "0.85rem", color: theme.palette.text.secondary }}>
                Price ($)
              </FormLabel>
              <Input
                id="price"
                type="number"
                placeholder="Enter Price Amount"
                error={Boolean(errors.price)}
                helperText={errors.price?.message}
                {...register("price")}
              />
            </FormControl>

            <FormControl>
              <FormLabel htmlFor="stock" sx={{ mb: 0.5, fontWeight: "600", fontSize: "0.85rem", color: theme.palette.text.secondary }}>
                Stock Available
              </FormLabel>
              <Input
                id="stock"
                type="number"
                placeholder="Enter Inventory Stock"
                error={Boolean(errors.stock)}
                helperText={errors.stock?.message}
                {...register("stock")}
              />
            </FormControl>

            <FormControl sx={{ gridColumn: { lg: "span 2" } }}>
              <FormLabel htmlFor="description" sx={{ mb: 0.5, fontWeight: "600", fontSize: "0.85rem", color: theme.palette.text.secondary }}>
                Product Description
              </FormLabel>
              <Input
                id="description"
                placeholder="Write layout description..."
                multiline
                rows={3}
                error={Boolean(errors.description)}
                helperText={errors.description?.message}
                {...register("description")}
              />
            </FormControl>
          </Box>

          <Button
            type="submit"
            disabled={isLoading}
            sx={{
              py: 1,
              px: 4,
              fontWeight: "bold",
              borderRadius: "8px",
              fontSize: "0.9rem",
              textTransform: "none",
              backgroundColor: isLoading ? "#cbd5e1" : "#6366f1",
              color: "white",
              "&:hover": {
                backgroundColor: "#4f46e5"
              }
            }}
          >
            {isLoading ? "Saving..." : "+ Save"}
          </Button>


        </Box>
      </Box>
    </Box>
  );
}