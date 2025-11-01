import React from "react";
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import { FiHome, FiDollarSign, FiCreditCard, FiUser } from "react-icons/fi";

const drawerWidth = 260;

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <FiHome /> },
    { name: "Income", path: "/income", icon: <FiDollarSign /> },
    { name: "Expenses", path: "/expense", icon: <FiCreditCard /> },
    { name: "Profile", path: "/profile", icon: <FiUser /> },
  ];

  const drawerContent = (
    <Box sx={{ width: drawerWidth, height: "100%", bgcolor: "#fff" }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 64,
          px: 3,
          borderBottom: "1px solid #e0e0e0",
        }}
      >
        <Typography variant="h6" fontWeight="bold" color="primary" fontSize={24}>
          Exp Tracky
        </Typography>
        <IconButton
          onClick={() => setSidebarOpen(false)}
          sx={{ display: { lg: "none" }, color: "primary.main" }}
        >
          <RxCross2 />
        </IconButton>
      </Box>

      <List sx={{ mt: 2 }}>
        {menuItems.map((item) => {
          const active = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.name}
              component={Link}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              sx={{
                mb: 1,
                borderRadius: 2,
                bgcolor: active ? "primary.main" : "transparent",
                color: active ? "white" : "text.primary",
                "&:hover": {
                  bgcolor: active ? "primary.dark" : "primary.light",
                  color: active ? "white" : "primary.main",
                },
              }}
            >
              <ListItemIcon sx={{ color: active ? "white" : "primary.main" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.name}
                primaryTypographyProps={{ fontWeight: 500 }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );

  return (
    <>
      <Drawer
        variant="temporary"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", lg: "none" },
          "& .MuiDrawer-paper": { width: drawerWidth },
        }}
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", lg: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            borderRight: "1px solid #e0e0e0",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </>
  );
}
