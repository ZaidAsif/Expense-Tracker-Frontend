import React, { useEffect, useRef, useState } from "react";
import DashLayout from "../../components/layout/DashLayout";
import {
  Box,
  Button,
  Stack,
  Typography,
  Card,
  Avatar,
  Divider,
  CircularProgress,
} from "@mui/material";
import { MdCloudUpload } from "react-icons/md";
import { toastAlert } from "../../utils";
import { apiEndPoints } from "../../constant/apiEndPoints";
import axios from "axios";
import Cookies from "js-cookie";

const Profile = () => {
  const inputRef = useRef();
  const [image, setImage] = useState();
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [preview, setPreview] = useState("");

  const handleClick = () => {
    inputRef.current.click();
  };

  const handleImageChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
    try {
      setLoading(true);
      const apiUrl = `${import.meta.env.VITE_BASE_URL}${apiEndPoints.uploadPofileImage}`;
      const formData = new FormData();
      formData.append("image", file);
      await axios.post(apiUrl, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${Cookies.get("token")}`,
        },
      });
      toastAlert({
        type: "success",
        message: "Profile Image Uploaded Successfully",
      });
      setRefresh(!refresh);
    } catch (error) {
      toastAlert({ type: "error", message: "Image upload failed!" });
    } finally {
      setLoading(false);
    }
  };

  const fetchUserProfile = async () => {
    try {
      const apiUrl = `${import.meta.env.VITE_BASE_URL}${apiEndPoints.getUser}`;
      const response = await axios.get(apiUrl, {
        headers: { Authorization: `Bearer ${Cookies.get("token")}` },
      });
      const data = response.data.data;
      Cookies.set("image", data.profileImageUrl);
      setUser(data);
      setPreview(data.profileImageUrl);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, [refresh]);

  return (
    <DashLayout pageTitle="Profile">
      <Stack
        direction="column"
        justifyContent="center"
        alignItems="center"
        sx={{ p: { xs: 2, md: 4 }, gap: 3 }}
      >
        {/* Gradient Header */}
        <Card
          sx={{
            width: "100%",
            maxWidth: 800,
            p: 4,
            borderRadius: 3,
            boxShadow: 4,
            background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)",
            color: "white",
            textAlign: "center",
          }}
        >
          <Typography variant="h4" fontWeight={700}>
            My Profile
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            Manage your personal information and preferences
          </Typography>
        </Card>

        {/* Profile Card */}
        <Card
          sx={{
            width: "100%",
            maxWidth: 800,
            p: 4,
            borderRadius: 4,
            boxShadow: 3,
            bgcolor: "white",
          }}
        >
          <Stack alignItems="center" spacing={2}>
            <Avatar
              src={
                preview ||
                user?.profileImageUrl ||
                "/src/assets/fallback-image.png"
              }
              alt="Profile Image"
              sx={{
                width: 140,
                height: 140,
                border: "4px solid #2563EB",
                boxShadow: 4,
              }}
            />

            <Typography
              variant="h6"
              fontWeight={600}
              sx={{ mt: 1, textAlign: "center" }}
            >
              {user?.fullName || "Full Name"}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user?.email || "Email Address"}
            </Typography>

            <Button
              variant="contained"
              sx={{
                mt: 2,
                background: "linear-gradient(45deg, #1E3A8A, #2563EB)",
                color: "white",
                px: 3,
                py: 1,
                fontWeight: 600,
                borderRadius: 2,
                "&:hover": {
                  background: "linear-gradient(45deg, #2563EB, #1E3A8A)",
                },
              }}
              startIcon={<MdCloudUpload />}
              onClick={handleClick}
              disabled={loading}
            >
              {loading ? "Uploading..." : "Upload New Image"}
            </Button>

            <input
              type="file"
              accept="image/*"
              ref={inputRef}
              style={{ display: "none" }}
              onChange={handleImageChange}
            />

            {image && (
              <Typography color="green" variant="body2">
                {image.name}
              </Typography>
            )}

            <Divider sx={{ width: "100%", my: 3 }} />

            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={3}
              sx={{ width: "100%", justifyContent: "center", textAlign: "center" }}
            >
              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Member Since
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  {user?.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "—"}
                </Typography>
              </Box>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Account Type
                </Typography>
                <Typography variant="body1" fontWeight={500}>
                  Standard
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Card>
      </Stack>
    </DashLayout>
  );
};

export default Profile;
