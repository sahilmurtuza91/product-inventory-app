import { useState } from "react";
import {
  Box,
  Button,
  CssBaseline,
  FormLabel,
  FormControl,
  Typography,
  Stack,
  styled,
  IconButton,
  InputAdornment,
  useTheme
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import MuiCard from "@mui/material/Card";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Input"

const Card = styled(MuiCard)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignSelf: "center",
  width: "100%",
  padding: theme.spacing(3.5),
  gap: theme.spacing(3),
  margin: "auto",
  backgroundColor: theme.palette.background.paper,
    border: theme.palette.mode === "dark" ? "1px solid #334155" : "1px solid #e2e8f0",
    boxShadow: theme.palette.mode === "dark"
        ? "0px 10px 25px rgba(0, 0, 0, 0.4)"
        : "rgba(0, 0, 0, 0.08) 0px 3px 8px",
    borderRadius: "20px",
    transition: "background-color 0.3s ease",
    [theme.breakpoints.up("sm")]: {
        maxWidth: "450px",
    },
}));

const SignInContainer = styled(Stack)(({ theme }) => ({
  width: "100%",
  padding: theme.spacing(2),
  justifyContent: "center",
  alignItems: "center",
}));

const validationSchema = Yup.object({
  Oldpassword: Yup.string()
    .min(8, "Password must be at least 8 character")
    .required("Password is required!"),
  password: Yup.string()
    .min(8, "Password must be at least 8 character")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[!@#$%^&*(),.?":{}|<>]/, "Password must contain at least one special character")
    .required("Password is required!"),
  ConfirmPassword: Yup.string()
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[!@#$%^&*(),.?":{}|<>]/, "Password must contain at least one special character")
    .required("Please confirm your password!")
    .oneOf([Yup.ref("password")], "Passwords do not match!"),
});

export default function ChangePassword() {

  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const [showPassword, setShowPassword] = useState({
    old: false,
    main: false,
    confirm: false,
  });

  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } }= useForm({
    defaultValues: {
      Oldpassword: "",
      password: "",
      ConfirmPassword: "",
    },
    mode:"onChange",
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = (values) => {
    navigate("/dashboard");
  };

  return (
    <>
      <CssBaseline />
      <SignInContainer direction="column">
        <Card variant="outlined">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              width: "100%",
              mb: 1,
            }}
          >
            <IconButton
              onClick={() => navigate("/dashboard")}
              sx={{
                position: "absolute",
                left: 0,
                color: theme.palette.text.primary,
                p: 0.5,
              }}
            >
              <ArrowBackIcon sx={{ fontSize: "1.4rem" }} />
            </IconButton>
            <Typography
              component="h1"
              sx={{
                width: "100%",
                fontSize: "1.2rem",
                fontWeight: "bold",
                textAlign: "center",
                color: theme.palette.text.primary,
              }}
            >
              Reset Password
            </Typography>
          </Box>

          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              gap: 1.5,
            }}
          >
            <FormControl>
              <FormLabel
                htmlFor="Oldpassword"
                sx={{
                  mb: 0.5,
                  fontWeight: "600",
                  fontSize: "0.85rem",
                  color: theme.palette.text.secondary,
                }}
              >
                Old Password
              </FormLabel>
              <Input
                id="Oldpassword"
                placeholder="Old Password"
                type={showPassword.old ? "text" : "password"}
                autoComplete="old-password"
                error={Boolean(errors.Oldpassword)}
                helperText={errors.Oldpassword?.message}
                {...register("Oldpassword")}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={() => setShowPassword((prev) => ({ ...prev, old: !prev.old }))}
                          onMouseDown={(e) => e.preventDefault()}
                          edge="end"
                        >
                          {showPassword.old ? <Visibility /> : <VisibilityOff />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </FormControl>

            <FormControl>
              <FormLabel
                htmlFor="password"
                sx={{
                  mb: 0.5,
                  fontWeight: "600",
                  fontSize: "0.85rem",
                  color: theme.palette.text.secondary,
                }}
              >
                Password
              </FormLabel>
              <Input
                id="password"
                placeholder="Password"
                type={showPassword.main ? "text" : "password"}
                autoComplete="new-password"
                error={Boolean(errors.password)}
                helperText={errors.password?.message}
                {...register("password")}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={() => setShowPassword((prev) => ({ ...prev, main: !prev.main }))}
                          onMouseDown={(e) => e.preventDefault()}
                          edge="end"
                        >
                          {showPassword.main ? <Visibility /> : <VisibilityOff />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </FormControl>

            <FormControl>
              <FormLabel
                htmlFor="ConfirmPassword"
                sx={{
                  mb: 0.5,
                  fontWeight: "600",
                  fontSize: "0.85rem",
                  color: theme.palette.text.secondary,
                }}
              >
                Confirm Password
              </FormLabel>
              <Input
                id="ConfirmPassword"
                placeholder="Confirm Password"
                type={showPassword.confirm ? "text" : "password"}
                autoComplete="new-password"
                error={Boolean(errors.ConfirmPassword)}
                helperText={errors.ConfirmPassword?.message}
                {...register("ConfirmPassword")}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={() => setShowPassword((prev) => ({ ...prev, confirm: !prev.confirm }))}
                          onMouseDown={(e) => e.preventDefault()}
                          edge="end"
                        >
                          {showPassword.confirm ? <Visibility /> : <VisibilityOff />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />
            </FormControl>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                py: 1,
                fontWeight: "bold",
                borderRadius: "8px",
                fontSize: "0.9rem",
                textTransform: "none",
                mt: 1,
                backgroundColor: "#6366f1",
              }}
            >
              Send
            </Button>
          </Box>
        </Card>
      </SignInContainer>
    </>
  );
}