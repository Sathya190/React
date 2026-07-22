import React from "react";
import { Box, Container, Typography, Card, CardContent, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { getLoggedInUser, logout } from "../utils/storage";

export default function Dashboard() {
  const user = getLoggedInUser();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <Layout>
      <Container sx={{ py: 8 }}>
        <Card sx={{ maxWidth: 500, mx: "auto" }}>
          <CardContent sx={{ p: 4, textAlign: "center" }}>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Welcome{user?.username ? `, ${user.username}` : ""} 🎉
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              You are logged in to Sathya Rhythm Dance Academy.
            </Typography>
            <Box sx={{ mb: 3, textAlign: "left", bgcolor: "grey.100", p: 2, borderRadius: 1 }}>
              <Typography variant="body2">
                Your session is stored in <code>localStorage</code> under the key{" "}
                <code>sra_auth_token</code>. Open DevTools → Application → Local Storage to inspect it.
              </Typography>
            </Box>
            <Button variant="contained" color="primary" onClick={handleLogout}>Logout</Button>
          </CardContent>
        </Card>
      </Container>
    </Layout>
  );
} 