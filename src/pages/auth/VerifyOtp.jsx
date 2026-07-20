import { useState, useRef, useEffect } from "react";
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
    useTheme
} from "@mui/material";
import MuiCard from "@mui/material/Card";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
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

export default function VerifyOtp() {
    const navigate = useNavigate();

    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const [countDown, setCountDown] = useState(59);
    const [otp, setOtp] = useState(new Array(4).fill(""));
    const [otpError, setOtpError] = useState("");

    const otpRef = useRef([]);

    useEffect(() => {
        if (countDown > 0) {
            const timer = setTimeout(() => {
                setCountDown(countDown - 1);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [countDown]);

    const handleOtpChange = (element, index) => {
        if (isNaN(element.value)) return false;

        let newOtp = [...otp];
        newOtp[index] = element.value.slice(0, 1);
        setOtp(newOtp);
        setOtpError("");

        if (index < 3 && element.value) {
            otpRef.current[index + 1].focus();
        }
    };

    const handleVerifySubmit = (e) => {
        e.preventDefault();
        const fullOtp = otp.join("");

        if (fullOtp.length < 4) {
            setOtpError("Please enter all 4 digits!");
            return;
        }

        navigate("/reset-pssword");
    };

    const handleResendClick = () => {
        setOtp(new Array(4).fill(""));
        setOtpError("");
        setCountDown(59);
        toast.success("A new OTP code has been sent to your email!");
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
                            onClick={() => navigate("/forgot-password")}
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
                            Verify OTP
                        </Typography>
                    </Box>

                    <Box
                        component="form"
                        onSubmit={handleVerifySubmit}
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            width: "100%",
                            gap: 1.5,
                        }}
                    >
                        <FormControl error={Boolean(otpError)}>
                            <FormLabel
                                sx={{
                                    mb: 1.5,
                                    fontWeight: "600",
                                    fontSize: "0.85rem",
                                    color: theme.palette.text.secondary,
                                    textAlign: "center",
                                }}
                            >
                                Enter 4-digit code sent to your email
                            </FormLabel>

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "center",
                                    gap: 2,
                                    mb: otpError ? 1 : 0,
                                }}
                            >
                                {otp.map((data, index) => (
                                    <Input
                                        ref={(el) => (otpRef.current[index] = el)}
                                        key={index}
                                        type="text"
                                        value={data}
                                        autoFocus={index === 0}
                                        slotProps={{
                                            input: {
                                                maxLength: 1,
                                                style: {
                                                    textAlign: "center",
                                                    fontSize: "1.2rem",
                                                    fontWeight: "bold",
                                                    padding: "8px 0",
                                                },
                                            }
                                        }}
                                        sx={{
                                            width: "50px",
                                        }}
                                        onChange={(e) => handleOtpChange(e.target, index)}
                                    />
                                ))}
                            </Box>

                            {otpError && (
                                <Typography
                                    variant="caption"
                                    color="error"
                                    sx={{ textAlign: "center", mt: 1, fontWeight: "500" }}
                                >
                                    {otpError}
                                </Typography>
                            )}
                        </FormControl>

                        <Box sx={{ display: "flex", flexDirection: "column", width: "100%" }}>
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
                                Verify OTP
                            </Button>

                            {countDown === 0 ? (
                                <Box sx={{ textAlign: "center", pt: 2 }}>
                                    <Typography
                                        onClick={handleResendClick}
                                        sx={{
                                            cursor: "pointer",
                                            color: "#6366f1",
                                            fontWeight: "700",
                                            fontSize: "0.85rem",
                                            display: "inline-block",
                                            "&:hover": { textDecoration: "underline" },
                                        }}
                                    >
                                        Resend OTP
                                    </Typography>
                                </Box>
                            ) : (
                                <Box sx={{ textAlign: "center", pt: 2 }}>
                                    <Typography sx={{ fontSize: "0.85rem", color: "#717171" }}>
                                        The verification code will expire in{" "}
                                        <span style={{ fontWeight: "bold", color: "#1d1d1d" }}>
                                            00:{countDown < 10 ? `0${countDown}` : countDown}
                                        </span>
                                    </Typography>
                                </Box>
                            )}
                        </Box>
                    </Box>
                </Card>
            </SignInContainer>
        </>
    );
}