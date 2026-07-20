import React from "react";
import { Box, Divider, Typography, CircularProgress, useTheme } from "@mui/material";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import InventoryIcon from "@mui/icons-material/Inventory";
import CategoryIcon from "@mui/icons-material/Category";
import WarningIcon from "@mui/icons-material/Warning";
import CropSquareIcon from "@mui/icons-material/CropSquare";
import CallToActionIcon from "@mui/icons-material/CallToAction";
import { useGetProductsQuery } from "../features/productApi";
import DashboardCard from "../components/DashboardCard";

const STATUS_COLORS = ["#6366f1", "#ef4444"];

export default function Dashboard() {

  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const { data, isLoading, error } = useGetProductsQuery();
  const products = data?.products || [];

  const totalProducts = products.length;
  const totalCategories = new Set(products.map((item) => item.category)).size;

  const lowStockproduct = products.filter((item) => item.stock < 10);
  const lowStockCount = lowStockproduct.length;

  const averagePrice =
    totalProducts > 0
      ? (
        products.reduce((sum, item) => sum + item.price, 0) / totalProducts
      ).toFixed(2)
      : "0.00";

  const TopCards = [
    {
      title: "Total Products",
      value: totalProducts,
      icon: <InventoryIcon fontSize="medium" />,
      trendColor: "#6366f1",
    },
    {
      title: "Total Categories",
      value: totalCategories,
      icon: <CategoryIcon fontSize="medium" />,
      trendColor: "#10b981",
    },
    {
      title: "Low Stock",
      value: lowStockCount,
      icon: <WarningIcon fontSize="medium" />,
      trendColor: "#ef4444",
    },
    {
      title: "Average Price",
      value: `$${averagePrice}`,
      icon: <AttachMoneyIcon fontSize="medium" />,
      trendColor: "#f59e0b",
    },
  ];

  const stockData = [
    { name: "In Stock Products", value: totalProducts - lowStockCount },
    { name: "Low Stock Products", value: lowStockCount },
  ];

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "70vh",
          gap: 2,
        }}
      >
        <CircularProgress size={45} sx={{ color: "#6366f1" }} />
        <Typography sx={{ color: theme.palette.text.secondary, fontWeight: "600" }}>
          Loading...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 4, textAlign: "center" }}>
        <Typography variant="h6" sx={{ color: theme.palette.error.main }} >Failed to load.</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ pb: 4 }}>
      <Typography
        sx={{
          pl: 3,
          pt: 3,
          fontWeight: 900,
          fontSize: "20px",
          color: theme.palette.text.primary,
        }}
      >
        Dashboard
      </Typography>

      <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full p-4">
        {TopCards.map((card, index) => (
          <DashboardCard
            key={index}
            title={card.title}
            value={card.value}
            icon={card.icon}
            trendColor={card.trendColor}
          />
        ))}
      </Box>

      <Box className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full p-4">
        <Box
          className="lg:col-span-1"
          sx={{
            backgroundColor: "#6366f1",
            borderRadius: "15px",
            padding: 3,
            color: "white",
            boxShadow: isDark ? "0px 4px 12px rgba(0,0,0,0.3)" : "none",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Typography sx={{ fontWeight: 800, fontSize: "18px" }}>
              Stock Overview
            </Typography>
            <Typography
              sx={{
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <CallToActionIcon fontSize="small" /> Stock Status
            </Typography>
          </Box>
          <Box sx={{ width: "100%", height: 220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={products.slice(0, 10).map((product) => ({
                  name: product.title.substring(0, 6),
                  value: product.stock,
                }))}
              >
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#ffffff"
                  strokeWidth={2.5}
                  dot={false}
                />
                <XAxis dataKey="name" hide={true} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? "#1e293b" : "#ffffff",
                    color: "#000000",
                    borderRadius: "8px",
                    border: isDark ? "1px solid #334155" : "none",
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mt: 2,
              pt: 1,
            }}
          >
            <Box>
              <Typography sx={{ fontWeight: "800", fontSize: "1.2rem" }}>
                {lowStockCount}
              </Typography>
              <Typography sx={{ fontSize: "0.85rem", opacity: 0.85 }}>
                Low Stock Products
              </Typography>
            </Box>
            <Box>
              <Typography sx={{ fontWeight: "800", fontSize: "1.2rem" }}>
                {totalProducts}
              </Typography>
              <Typography sx={{ fontSize: "0.85rem", opacity: 0.85 }}>
                Total Products
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            backgroundColor: theme.palette.background.paper,
            border: isDark ? "1px solid #334155" : "1px solid #f1f5f9",
            borderRadius: "15px",
            padding: 3,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: isDark ? "0px 4px 12px rgba(0, 0, 0, 0.2)" : "0px 1px 3px rgba(0,0,0,0.05)",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: "17px",
                color: theme.palette.text.primary,
                mb: 1,
              }}
            >
              Stock Distribution
            </Typography>
            <Divider sx={{ borderColor: isDark ? "#334155" : "#e2e8f0" }}/>
          </Box>
          <Box
            sx={{
              width: "100%",
              height: 180,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stockData}
                  cx="50%"
                  cy="50%"
                  innerRadius="55%"
                  outerRadius="75%"
                  dataKey="value"
                >
                  {stockData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={STATUS_COLORS[index % STATUS_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: isDark ? "#1e293b" : "#ffffff",
                    color: isDark ? "#ffffff" : "#000000",
                    borderRadius: "8px",
                    border: isDark ? "1px solid #334155" : "none",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            {stockData.map((entry, index) => (
              <Typography
                key={index}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "12px",
                  fontWeight: "700",
                  color: STATUS_COLORS[index % STATUS_COLORS.length],
                }}
              >
                <CropSquareIcon sx={{ fontSize: "14px" }} />
                {entry.name}
              </Typography>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
