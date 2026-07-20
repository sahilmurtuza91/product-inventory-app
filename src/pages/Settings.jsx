import React from "react";
import {
    Box,
    Typography,
    Paper,
    Button,
    Radio,
    RadioGroup,
    FormControl,
    FormControlLabel,
    useTheme
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useDispatch, useSelector } from "react-redux";
import { setTheme } from "../redux/themeSlice";
import { useNavigate } from "react-router-dom";

export default function Settings() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const currentTheme = useSelector((state) => state.theme.mode);

    const handleThemeChange = (event) => {
        dispatch(setTheme(event.target.value));
    };

    return (
        <Box
            sx={{
                px: { xs: 2, sm: 3 },
                pt: 4,
                pb: 4,
                display: "flex",
                flexDirection: "column",
                gap: "25px"
            }}
        >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography
                    sx={{
                        fontSize: "20px",
                        fontWeight: 900,
                        color: theme.palette.text.primary
                    }}
                >
                    Settings
                </Typography>

                <Button
                    onClick={() => navigate(-1)}
                    startIcon={<ArrowBackIcon />}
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

            <Paper
                sx={{
                    p: { xs: 3, sm: 4 },
                    borderRadius: "10px",
                    backgroundColor: theme.palette.background.paper,
                    border: isDark ? "1px solid #334155" : "1px solid #f1f5f9",
                    boxShadow: isDark ? "0px 4px 12px rgba(0, 0, 0, 0.3)" : "0px 1px 3px rgba(0,0,0,0.05)",
                    transition: "background-color 0.3s ease",
                }}
            >
                <Typography
                    sx={{
                        fontWeight: 800,
                        fontSize: "1.1rem",
                        mb: 2,
                        color: theme.palette.text.primary
                    }}
                >
                    Appearance Theme
                </Typography>

                <FormControl component="fieldset">
                    <RadioGroup
                        value={currentTheme}
                        onChange={handleThemeChange}
                        sx={{ gap: 1 }}
                    >
                        <FormControlLabel
                            value="light"
                            control={
                                <Radio
                                    sx={{
                                        color: isDark ? "#94a3b8" : "#64748b",
                                        "&.Mui-checked": { color: "#6366f1" }
                                    }}
                                />
                            }
                            label={
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: theme.palette.text.primary, fontWeight: 600 }}>
                                    Light Theme
                                </Box>
                            }
                        />

                        <FormControlLabel
                            value="dark"
                            control={
                                <Radio
                                    sx={{
                                        color: isDark ? "#94a3b8" : "#64748b",
                                        "&.Mui-checked": { color: "#6366f1" }
                                    }}
                                />
                            }
                            label={
                                <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: theme.palette.text.primary, fontWeight: 600 }}>
                                    Dark Theme
                                </Box>
                            }
                        />
                    </RadioGroup>
                </FormControl>
            </Paper>
        </Box>
    );
}