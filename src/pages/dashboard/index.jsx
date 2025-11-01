import React, { useEffect, useState } from "react";
import DashLayout from "../../components/layout/DashLayout";
import axios from "axios";
import { apiEndPoints } from "../../constant/apiEndPoints";
import Cookies from "js-cookie";
import {
  Box,
  Stack,
  Typography,
  Grid,
  Paper,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { MdOutlinePayment, MdOutlineAccountBalance } from "react-icons/md";
import { FaMoneyBillWave } from "react-icons/fa";
import { BarChart } from "@mui/x-charts";
import Chart1 from "../../components/charts/Chart1";

const Dashboard = () => {
  const [data, setData] = useState({});
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const fetchData = async () => {
    try {
      const apiUrl = `${import.meta.env.VITE_BASE_URL}${
        apiEndPoints.getTracker
      }`;
      const response = await axios.get(apiUrl, {
        headers: {
          Authorization: `Bearer ${Cookies.get("token")}`,
        },
      });
      console.log("response", response);
      setData(response.data?.data[0] || {});
    } catch (error) {
    console.log("tracker error", error);
  }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const CardBox = ({ title, value, icon, color }) => (
    <Paper
      elevation={4}
      sx={{
        p: 3,
        borderRadius: 3,
        bgcolor: color.bg,
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
        },
      }}
    >
      {icon}
      <Typography variant="subtitle1" sx={{ mt: 1 }}>
        {title}
      </Typography>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>
        ${value?.toLocaleString() || 0}
      </Typography>
    </Paper>
  );

  return (
    <DashLayout pageTitle="Dashboard">
      {/* Cards Section */}
      <Box sx={{ p: { xs: 2, sm: 3 }, mt: 2 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <CardBox
              title="Total Balance"
              value={data?.totalAmount}
              icon={<MdOutlineAccountBalance size={35} />}
              color={{ bg: "#1976d2" }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <CardBox
              title="Total Income"
              value={data?.totalIncome}
              icon={<MdOutlinePayment size={35} />}
              color={{ bg: "#6a1b9a" }}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <CardBox
              title="Total Expense"
              value={data?.totalExpense}
              icon={<FaMoneyBillWave size={35} />}
              color={{ bg: "#d32f2f" }}
            />
          </Grid>
        </Grid>
      </Box>

      {/* Charts Section */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems="stretch"
        spacing={3}
        sx={{
          p: { xs: 2, sm: 3 },
          mt: 2,
        }}
      >
        {/* Bar Chart */}
        <Paper
          elevation={3}
          sx={{
            flex: 1,
            borderRadius: 3,
            p: 2,
            minHeight: 350,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <BarChart
            xAxis={[{ data: ["Balance", "Income", "Expenses"] }]}
            series={[
              {
                data: [
                  Math.abs(data?.totalAmount || 0),
                  data?.totalIncome || 0,
                  data?.totalExpense || 0,
                ],
                label: "Financial Overview",
                color: "#1976d2",
              },
            ]}
            height={300}
          />
        </Paper>

        {/* Pie / Donut Chart */}
        <Paper
          elevation={3}
          sx={{
            flex: 1,
            borderRadius: 3,
            p: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 350,
          }}
        >
          <Chart1
            totalAmount={data?.totalAmount || 0}
            totalIncome={data?.totalIncome || 0}
            totalExpense={data?.totalExpense || 0}
          />
        </Paper>
      </Stack>
    </DashLayout>
  );
};

export default Dashboard;
