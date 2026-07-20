import { useState } from "react";
import { useNavigate } from "react-router-dom"; // 🔥 Yeh missing tha!
import {
    Box,
    Typography,
    CircularProgress,
    Button,
    Pagination,
    Stack,
    useTheme
} from "@mui/material";
import { useGetOrdersQuery } from "../features/orderApi";
import { useGetUsersQuery } from "../features/userApi";
import Input from "../components/Input";

const ordersPerPage = 10;

export default function Orders() {
    const navigate = useNavigate();
    const [searchName, setSearchName] = useState("");
    const [page, setPage] = useState(1);

    const theme = useTheme();
    const isDark = theme.palette.mode === "dark";

    const tableColumns = [
        { index: "Order ID", value: "id" },
        { index: "User Name", value: "userName" },
        { index: "Products", value: "totalProducts", suffix: " items" },
        { index: "Quantity", value: "totalQuantity" },
        { index: "Total Amount", value: "total", prefix: "$" }
    ];

    const { data: ordersData, isLoading: ordersLoading } = useGetOrdersQuery({ limit: 0 });
    const { data: usersData, isLoading: usersLoading } = useGetUsersQuery();

    const orders = ordersData?.carts || [];
    const users = usersData?.users || [];

    const userNames = {};
    users.forEach((user) => {
        userNames[user.id] = `${user.firstName} ${user.lastName}`;
    });
    const structuredOrders = orders.map((order) => ({
        ...order,
        userName: userNames[order.userId] || "Unknown User",
        total: order.total?.toFixed ? order.total.toFixed(2) : order.total
    }));

    let filteredOrders = structuredOrders.filter((order) =>
        order.userName.toLowerCase().includes(searchName.toLowerCase())
    );

    const startIndex = (page - 1) * ordersPerPage;
    const endIndex = startIndex + ordersPerPage;
    const currentData = filteredOrders.slice(startIndex, endIndex);

    const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

    if (ordersLoading || usersLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 8, alignItems: "center", gap: 2 }}>
                <CircularProgress size={40} sx={{ color: "#6366f1" }} />
                <Typography sx={{ color: "#64748b", fontWeight: 600 }}>Loading orders...</Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ px: 3, pt: 4, display: "flex", flexDirection: "column", gap: "25px" }}>

            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography sx={{ fontWeight: 900, fontSize: "20px", color: theme.palette.text.primary }}>
                    Orders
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
                        "&:hover": { backgroundColor: "#4f46e5" }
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
                    padding: { xs: 2, sm: 4 },
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: isDark ? "0px 4px 12px rgba(0, 0, 0, 0.3)" : "0px 1px 3px rgba(0,0,0,0.05)",
                    transition: "background-color 0.3s ease",
                }}
            >
                <Box sx={{ maxWidth: 320, mb: 4 }}>
                    <Input
                        placeholder="Search user..."
                        value={searchName}
                        onChange={(e) => {
                            setSearchName(e.target.value);
                            setPage(1);
                        }}
                    />
                </Box>

                <Box sx={{ width: "100%", overflowX: "auto", mb: 2 }}>
                    <Box
                        sx={{
                            display: "flex",
                            minWidth: "850px",
                            backgroundColor: isDark ? "#0f172a" : "#f8fafc",
                            borderBottom: isDark ? "1px solid #334155" : "1px solid #e2e8f0",
                            py: 2,
                            borderRadius: "8px 8px 0 0"
                        }}
                    >
                        {tableColumns.map((item, index) => (
                            <Box key={index} sx={{ flex: 1, textAlign: "center" }}>
                                <Typography sx={{ color: theme.palette.text.secondary, fontSize: "14px", fontWeight: 700 }}>
                                    {item.index}
                                </Typography>
                            </Box>
                        ))}
                    </Box>

                    <Box sx={{ display: "flex", flexDirection: "column", minWidth: "850px" }}>
                        {filteredOrders.length === 0 ? (
                            <Box
                                sx={{
                                    py: 5,
                                    textAlign: "center",
                                    bborderBottom: isDark ? "1px solid #334155" : "1px solid #e2e8f0"
                                }}>
                                <Typography
                                    sx={{
                                        color: theme.palette.text.secondary, fontSize: "16px",
                                        fontWeight: 600
                                    }}>
                                    No order found.
                                </Typography>
                            </Box>
                        ) : (
                            currentData.map((row, rowIndex) => (
                                <Box
                                    key={row.id}
                                    sx={{
                                        display: "flex",
                                        flexDirection: "row",
                                        width: "100%",
                                        py: 2,
                                        borderBottom: isDark ? "1px solid #334155" : "1px solid #f1f5f9",
                                        alignItems: "center",
                                        borderBottom: isDark ? "1px solid #334155" : "1px solid #f1f5f9",
                                    }}
                                >
                                    {tableColumns.map((col, colIndex) => {
                                        const cellValue = row[col.value];
                                        const isTotalAmount = col.value === "total";

                                        return (
                                            <Box key={colIndex} sx={{ flex: 1, textAlign: "center", px: 1 }}>
                                                <Typography
                                                    sx={{
                                                        fontSize: "14px",
                                                        fontWeight: isTotalAmount ? "800" : "600",
                                                        color: isTotalAmount && !isDark ? "#0f172a" : theme.palette.text.primary
                                                    }}
                                                >
                                                    {col.prefix || ""}{cellValue}{col.suffix || ""}
                                                </Typography>
                                            </Box>
                                        );
                                    })}
                                </Box>
                            ))
                        )}
                    </Box>
                </Box>

                {filteredOrders.length > ordersPerPage && (
                    <Stack spacing={2} sx={{ mt: 4, alignItems: "center" }}>
                        <Pagination
                            page={page}
                            count={totalPages}
                            onChange={(event, value) => setPage(value)}
                            sx={{
                                "& .MuiPaginationItem-root": { 
                                    fontWeight: "bold", 
                                    borderRadius: "8px",
                                    color: theme.palette.text.primary,
                                },
                                "& .Mui-selected": { 
                                    backgroundColor: "#6366f1 !important", 
                                    color: "white !important" 
                                }
                            }}
                        />
                    </Stack>
                )}
            </Box>
        </Box>
    );
}