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
    useTheme,
} from "@mui/material";
import MuiCard from "@mui/material/Card";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Input from "../../components/Input";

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
    email: Yup.string()
        .required("Email is required!")
        .matches(
            /^(([^<>()[\].,;:\s@"]+(\.[^<>()[\].,;:\s@"]+)*)|(".+"))@(([^<>()[\].,;:\s@"]+\.)+[^<>()[\].,;:\s@"]{2,})$/i,
            "Please enter a valid email address!",
        ),
});

function ForgotPasswordPage() {
    const navigate = useNavigate();

    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: {
            email: "",
        },
        mode: "onChange",
        resolver: yupResolver(validationSchema),
    });

    const onSubmit = (values) => {
        navigate("/verify-otp");
    };

    return (
        <>
            <CssBaseline />
            <SignInContainer direction="column">
                <Card variant="outlined">
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', width: '100%', mb: 1 }}>
                        <IconButton
                            onClick={() => navigate('/')}
                            sx={{
                                position: 'absolute',
                                left: 0,
                                color: theme.palette.text.primary,
                                p: 0.5
                            }}
                        >
                            <ArrowBackIcon sx={{ fontSize: '1.4rem' }} />
                        </IconButton>
                        <Typography
                            component="h1"
                            variant="h4"
                            sx={{
                                width: "100%",
                                fontSize: "1.1rem",
                                fontWeight: "bold",
                                textAlign: "center",
                                mb: 0.5,
                                color: theme.palette.text.primary,
                            }}
                        >
                            Forgot Password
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
                                htmlFor="email"
                                sx={{
                                    mb: 0.5,
                                    fontWeight: "600",
                                    fontSize: "0.85rem",
                                    color: theme.palette.text.secondary,
                                }}
                            >
                                Email Address
                            </FormLabel>
                            <Input
                                id="email"
                                type="email"
                                placeholder="Email Address"
                                autoComplete="email"
                                error={Boolean(errors.email)}
                                helperText={errors.email?.message}
                                {...register("email")}
                            />
                        </FormControl>

                        <Button
                            type="submit"
                            fullWidth
                            color="primary"
                            variant="contained"
                            sx={{
                                py: 1,
                                fontWeight: "bold",
                                borderRadius: "8px",
                                fontSize: "0.9rem",
                                textTransform: "none",
                                mt: 1,
                                backgroundColor: "#6366f1",
                                color: "#ffffff",
                                "&:hover": {
                                    backgroundColor: "#4f46e5",
                                },
                                "&.Mui-disabled": {
                                    backgroundColor: isDark ? "#334155" : "#cbd5e1",
                                    color: isDark ? "#94a3b8" : "#ffffff",
                                },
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

export default ForgotPasswordPage