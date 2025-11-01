import React, { useEffect, useState } from "react";
import DashLayout from "../../components/layout/DashLayout";
import {
  Box,
  Button,
  Stack,
  Typography,
  Card,
  IconButton,
  Tooltip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { MdOutlineDelete, MdAdd, MdRefresh } from "react-icons/md";
import { IoMdDownload } from "react-icons/io";
import { ExpenseModal } from "../../components/modals/ExpenseModal";
import axios from "axios";
import Cookies from "js-cookie";
import { toastAlert } from "../../utils";
import { apiEndPoints } from "../../constant/apiEndPoints";

const Expense = () => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);
  const [isRefresh, setIsRefresh] = useState(false);

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}${apiEndPoints.getExpense}`,
        { headers: { Authorization: `Bearer ${Cookies.get("token")}` } }
      );
      setData(response.data?.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_BASE_URL}${apiEndPoints.deleteExpense(id)}`,
        { headers: { Authorization: `Bearer ${Cookies.get("token")}` } }
      );
      toastAlert({ type: "success", message: "Expense Deleted Successfully" });
      setIsRefresh(!isRefresh);
    } catch (error) {
      toastAlert({ type: "error", message: error.message });
    }
  };

  const downloadSheet = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_BASE_URL}${apiEndPoints.downloadExpense}`,
        { responseType: "blob", headers: { Authorization: `Bearer ${Cookies.get("token")}` } }
      );
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.download = "expense-report.xlsx";
      link.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [isRefresh]);

  return (
    <DashLayout pageTitle="Expenses">
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        mb={4}
      >
        <Typography variant="h4" sx={{ fontWeight: 700, color: "#1E3A8A" }}>
          Expense Tracker
        </Typography>
        <Button
          variant="contained"
          startIcon={<MdAdd />}
          sx={{
            background: "linear-gradient(45deg, #1E3A8A, #DC2626)",
            color: "white",
            borderRadius: 2,
            px: 3,
            "&:hover": {
              background: "linear-gradient(45deg, #DC2626, #1E3A8A)",
            },
          }}
          onClick={() => setOpen(true)}
        >
          Add Expense
        </Button>
      </Stack>

      {/* Table Section */}
      <Card sx={{ p: 3, borderRadius: 4, boxShadow: 5 }}>
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <Tooltip title="Refresh">
            <IconButton onClick={fetchData} sx={{ color: "#DC2626" }}>
              <MdRefresh />
            </IconButton>
          </Tooltip>

          <Button
            variant="outlined"
            startIcon={<IoMdDownload />}
            sx={{
              borderColor: "#1E3A8A",
              color: "#1E3A8A",
              borderRadius: 2,
              "&:hover": {
                backgroundColor: "#1E3A8A",
                color: "white",
              },
            }}
            onClick={downloadSheet}
          >
            Download Report
          </Button>
        </Stack>

        <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
          <Table>
            <TableHead sx={{ bgcolor: "#1E3A8A" }}>
              <TableRow>
                <TableCell sx={{ color: "#fff", fontWeight: 700 }}>Amount</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 700 }}>Category</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 700 }}>Date</TableCell>
                <TableCell sx={{ color: "#fff", fontWeight: 700 }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.length > 0 ? (
                data.map((expense) => (
                  <TableRow
                    key={expense._id}
                    hover
                    sx={{
                      "&:nth-of-type(odd)": { bgcolor: "#f9f9f9" },
                      "&:hover": { bgcolor: "#f1f5ff" },
                    }}
                  >
                    <TableCell>${expense.amount}</TableCell>
                    <TableCell>{expense.category}</TableCell>
                    <TableCell>{new Date(expense.date).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <IconButton color="error" onClick={() => deleteExpense(expense._id)}>
                        <MdOutlineDelete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    <Typography variant="body1" color="text.secondary">
                      No expenses added yet.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <ExpenseModal open={open} setOpen={setOpen} isRefresh={isRefresh} setIsRefresh={setIsRefresh} />
    </DashLayout>
  );
};

export default Expense;
