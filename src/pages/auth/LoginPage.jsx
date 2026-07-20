import { useState } from "react";
import {
  Box,
  Button,
  FormControlLabel,
  FormLabel,
  FormControl,
  Link,
  Typography,
  Stack,
  styled,
  IconButton,
  InputAdornment,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import MuiCard from "@mui/material/Card";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import Input from "../../components/Input";
import { useLoginUserMutation } from "../../features/authApi";
import { loginUser } from "../../redux/userSlice";

const Card = styled(MuiCard)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignSelf: "center",
  width: "100%",
  padding: theme.spacing(3.5),
  gap: theme.spacing(3),
  margin: "auto",
  backgroundColor: "#f4f4f4",
  boxShadow: "rgba(0, 0, 0, 0.24) 0px 3px 8px",
  borderRadius: "20px",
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

const validation = Yup.object({
  username: Yup.string().required("username is required!"),
  password: Yup.string()
    .required("Password is required!")
    .min(8, "Password must be at least 8 character"),
});

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [checkLoginUser, { isLoading }] = useLoginUserMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      password: "",
    },
    mode: "onChange",
    resolver: yupResolver(validation),
  });

  const onSubmit = async (values) => {
    try {
      const response = await checkLoginUser({
        username: values.username,
        password: values.password,
      }).unwrap();

      dispatch(loginUser(response));

      toast.success("Welcome back");
      navigate("/dashboard");
    } catch (error) {
      toast.error(error?.data?.message || "Invalid username or password");
    }
  };

  return (
    <SignInContainer direction="column">
      <Card variant="outlined">
        <Typography
          component="h1"
          variant="h4"
          sx={{
            width: "100%",
            fontSize: "1.1rem",
            fontWeight: "bold",
            textAlign: "center",
            mb: 0.5,
            color: "#333",
          }}
        >
          Log in to product inventory app
        </Typography>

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
              htmlFor="username"
              sx={{
                mb: 0.5,
                fontWeight: "600",
                fontSize: "0.85rem",
                color: "#475569",
              }}
            >
              Username
            </FormLabel>
            <Input
              id="username"
              type="username"
              placeholder="Username"
              autoComplete="username"
              error={Boolean(errors.username)}
              helperText={errors.username?.message}
              {...register("username")}
            />
          </FormControl>

          <FormControl>
            <FormLabel
              htmlFor="password"
              sx={{
                mb: 0.5,
                fontWeight: "600",
                fontSize: "0.85rem",
                color: "#475569",
              }}
            >
              Password
            </FormLabel>
            <Input
              placeholder="Password"
              type={showPassword ? "text" : "password"}
              id="password"
              autoComplete="current-password"
              error={Boolean(errors.password)}
              helperText={errors.password?.message}
              {...register("password")}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={() => setShowPassword(!showPassword)}
                        onMouseDown={(e) => e.preventDefault()}
                        edge="end"
                      >
                        {showPassword ? <Visibility /> : <VisibilityOff />}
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
            color="primary"
            variant="contained"
            disabled={isLoading}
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
            {isLoading ? "Signing In..." : "Sign in"}
          </Button>

          <Link
            onClick={() => navigate("/forgot-password")}
            component="button"
            type="button"
            variant="body2"
            sx={{
              alignSelf: "center",
              mt: 1,
              textDecoration: "none",
              fontSize: "0.825rem",
              cursor: "pointer",
            }}
          >
            Forgot your password?
          </Link>
        </Box>
      </Card>
    </SignInContainer>
  );
}
