import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import ReorderIcon from "@mui/icons-material/Reorder";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import Person2Icon from "@mui/icons-material/Person2";
import SettingsIcon from "@mui/icons-material/Settings";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

export default [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: <DashboardIcon />,
  },
  {
    title: "Products",
    path: "/products",
    icon: <InventoryIcon />,
  },
  {
    title: "Product Management",
    path: "/product-management",
    icon: <BookmarkBorderIcon />,
  },
  {
    title: "Wishlist",
    path: "/wishlist",
    icon: <FavoriteBorderIcon />,
  },
  {
    title: "Cart",
    path: "/cart",
    icon: <ShoppingCartIcon />
  },
  {
    title: "Orders",
    path: "/orders",
    icon: <ReorderIcon />,
  },
  {
    title: "Profile",
    path: "/profile",
    icon: <Person2Icon />,
  },
  {
    title: "Settings",
    path: "/settings",
    icon: <SettingsIcon />,
  },
];