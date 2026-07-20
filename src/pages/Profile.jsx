import { useRef, useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  FormControl,
  FormLabel,
  Avatar,
  IconButton,
  Tooltip,
  useTheme
} from "@mui/material";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Input from "../components/Input";

const profileValidation = Yup.object({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string().email("Must be a valid email").required("Email is required"),
});

export default function Profile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [imagePreview, setImagePreview] = useState(null);

  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const currentUser = useSelector((state) => state.user?.user);
  // console.log("CurrentUser: ",currentUser)

  const { register, handleSubmit, reset, formState: { errors, isDirty } } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      username:"",
      email: "",
    },
    mode: "onChange",
    resolver: yupResolver(profileValidation),
  });

  useEffect(() => {
    if (currentUser) {
      reset({
        firstName: currentUser.firstName || "",
        lastName: currentUser.lastName || "",
        username:currentUser.username|| "",
        email: currentUser.email || "",
      });
      if (currentUser.image) {
        setImagePreview(currentUser.image);
      }
    }
  }, [currentUser, reset]);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const onSubmit = (values) => {
    try {
      toast.success("Profile updated successfully");
      reset(values); 
    } catch (error) {
      toast.error("Failed to update profile settings.");
    }
  };

  return (
    <Box sx={{ px: 3, pt: 4, display: "flex", flexDirection: "column", gap: "25px" }}>
      <Box 
        sx={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: { xs: "flex-start", sm: "center" }, 
          flexDirection: { xs: "column", sm: "row" },
          gap: 2 
        }}
      >
        <Typography sx={{ fontWeight: 900, fontSize: "20px", color: theme.palette.text.primary }}>
          Profile Settings
        </Typography>
        <Box 
          sx={{ 
            display: "flex", 
            gap: 2, 
            width: { xs: "100%", sm: "auto" },
            flexDirection: { xs: "column", sm: "row" } 
          }}
        >
          <Button
            onClick={() => navigate("/change-password")}
            sx={{
              backgroundColor: "#6366f1",
              color: "white",
              textTransform: "none",
              fontWeight: "bold",
              px: 3,
              py: { xs: 1, sm: "auto" },
              borderRadius: "8px",
              width: { xs: "100%", sm: "auto" },
              "&:hover": { backgroundColor: "#4f46e5" }
            }}
          >
            Change Password
          </Button>

          <Button
            onClick={() => navigate(-1)}
            sx={{
              backgroundColor: "#6366f1",
              color: "white",
              textTransform: "none",
              fontWeight: "bold",
              px: 3,
              py: { xs: 1, sm: "auto" },
              borderRadius: "8px",
              width: { xs: "100%", sm: "auto" },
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
          boxShadow: isDark ? "0px 4px 12px rgba(0, 0, 0, 0.3)" : "0px 1px 3px rgba(0,0,0,0.05)",
          transition: "background-color 0.3s ease",
        }}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageChange}
          accept="image/*"
          style={{ display: "none" }}
        />

        <Typography sx={{ fontWeight: 500, fontSize: "15px", color: theme.palette.text.secondary, mb: 1 }}>
          Profile Picture
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, mb: 4 }}>
          <Tooltip title="Upload Profile Picture">
            <IconButton
              onClick={handleImageClick}
              sx={{
                position: "relative",
                width: 100,
                height: 100,
                backgroundColor: isDark ? "#1e293b" : "#f0f2f5",
                borderRadius: "50%",
                overflow: "hidden",
                border: isDark ? "1px dashed #475569" : "1px dashed #cbd5e1",
                "&:hover": {
                  backgroundColor: isDark ? "#334155" : "#e2e8f0",
                  "& .camera-overlay": { opacity: 1 }
                },
              }}
            >
              <Avatar
                src={imagePreview || ""}
                alt="Profile"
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
        </Box>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} >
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
              <FormLabel htmlFor="firstName" sx={{ mb: 0.5, fontWeight: "600", fontSize: "0.85rem", color: theme.palette.text.secondary }}>
                First Name
              </FormLabel>
              <Input
                id="firstName"
                placeholder="Enter First Name"
                error={Boolean(errors.firstName)}
                helperText={errors.firstName?.message}
                {...register("firstName")}
              />
            </FormControl>

            <FormControl>
              <FormLabel htmlFor="lastName" sx={{ mb: 0.5, fontWeight: "600", fontSize: "0.85rem", color: theme.palette.text.secondary }}>
                Last Name
              </FormLabel>
              <Input
                id="lastName"
                placeholder="Enter Last Name"
                error={Boolean(errors.lastName)}
                helperText={errors.lastName?.message}
                {...register("lastName")}
              />
            </FormControl>

            <FormControl>
              <FormLabel htmlFor="email" sx={{ mb: 0.5, fontWeight: "600", fontSize: "0.85rem", color: theme.palette.text.secondary }}>
                Email Address
              </FormLabel>
              <Input
                id="email"
                type="email"
                placeholder="Enter Email Address"
                error={Boolean(errors.email)}
                helperText={errors.email?.message}
                {...register("email")}
              />
            </FormControl>

            <FormControl>
              <FormLabel htmlFor="username" sx={{ mb: 0.5, fontWeight: "600", fontSize: "0.85rem", color: theme.palette.text.secondary }}>
                username
              </FormLabel>
              <Input
                id="username"
                placeholder="Enter username"
                error={Boolean(errors.username)}
                helperText={errors.username?.message}
                {...register("username")}
              />
            </FormControl>
          </Box>
          <Button
            type="submit"
            disabled={!isDirty}
            sx={{
              py: 1.2,
              px: 4,
              fontWeight: "bold",
              borderRadius: "8px",
              fontSize: "0.9rem",
              textTransform: "none",
              width: { xs: "100%", sm: "auto" },
              backgroundColor: !isDirty ? "#cbd5e1" : "#6366f1",
              color: "white",
              "&:hover": {
                backgroundColor: !isDirty ? "#cbd5e1" : "#4f46e5"
              }
            }}
          >
            Update Profile
          </Button>
        </Box>
      </Box>
    </Box>
  );
}