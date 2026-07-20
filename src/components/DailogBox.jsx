import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button,
    useTheme
} from "@mui/material";

export default function DialogBox({open, title, description, onConfirm, onCancel, loading }) {
    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";
    return (
        <Dialog 
            open={open} 
            onClose={onCancel}
            PaperProps={{
                sx: {
                    backgroundColor: theme.palette.background.paper,
                    border: isDark ? "1px solid #334155" : "1px solid #f1f5f9",
                    borderRadius: "12px",
                    boxShadow: isDark ? "0px 10px 25px rgba(0,0,0,0.5)" : "0px 10px 25px rgba(0,0,0,0.08)",
                    padding: 1,
                    minWidth: { xs: "280px", sm: "360px" }
                }
            }}
        >
            <DialogTitle sx={{ fontWeight: 800, color: theme.palette.text.primary, fontSize: "1.1rem" }}>
                {title || "Are you sure?"}
            </DialogTitle>

            <DialogContent>
                <DialogContentText sx={{ color: theme.palette.text.secondary, fontSize: "0.9rem" }}>
                    {description || "Do you want to continue?"}
                </DialogContentText>
            </DialogContent>

            <DialogActions sx={{ p: 2, pt: 0, gap: 1 }}>
                <Button
                    onClick={onCancel}
                    disabled={loading}
                    sx={{
                        color: isDark ? "#cbd5e1" : "#475569",
                        fontWeight: "600",
                        textTransform: "none",
                        borderRadius: "8px",
                        "&:hover": {
                            backgroundColor: isDark ? "#334155" : "#f1f5f9",
                        }
                    }}
                >
                    Cancel
                </Button>

                <Button
                    onClick={onConfirm}
                    disabled={loading}
                    sx={{
                        backgroundColor: "#ef4444",
                        color: "white",
                        fontWeight: "bold",
                        textTransform: "none",
                        borderRadius: "8px",
                        px: 2.5,
                        "&:hover": {
                            backgroundColor: "#dc2626",
                        },
                        "&.Mui-disabled": {
                            backgroundColor: isDark ? "#334155" : "#cbd5e1",
                            color: isDark ? "#94a3b8" : "#ffffff",
                        }
                    }}
                >
                    {loading ? "Loading..." : "Confirm"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}