import React, { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
  Checkbox,
  FormControlLabel,
  Link as MuiLink,
  Stack,
} from "@mui/material";
import Layout from "../components/Layout";
import { saveLoginAttempt, saveLoggedInUser } from "../utils/storage";
import nataraj from "../assets/images/nataraj.jpg";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // 1. LocalStorage Attempt Log (Optional)
    saveLoginAttempt({ email, password, remember });

    // 2. Admin Quick Check (Hardcoded for testing)
    if (email === "admin@sathya.com" && password === "1234") {
      saveLoggedInUser({ email, role: "admin" });
      navigate("/admin");
      return;
    }

    // 3. MongoDB Backend API Call for Regular Users
    try {
      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: email, password }), // sending 'email' as 'username'
      });

      const data = await response.json();

      if (response.ok) {
        saveLoggedInUser({ email, role: "student" });
        alert("Login Successful! Welcome!");
        navigate("/dashboard");
      } else {
        setError(data.message || "Invalid Username or Password");
      }
    } catch (err) {
      console.error("Login Fetch Error:", err);
      setError("Backend Server (Port 5000) Connect ஆகல!");
    }
  };

  return (
    <Layout>
      <Box
        sx={{
          position: "relative",
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          component="img"
          src={nataraj}
          alt="Sathya Rhythm Dance Academy"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <Box sx={{ position: "absolute", inset: 0, bgcolor: "rgba(20,15,10,0.55)" }} />

        <Container maxWidth="xs" sx={{ position: "relative", zIndex: 1 }}>
          <Paper
            elevation={10}
            sx={{
              p: 4,
              borderRadius: 3,
              bgcolor: "rgba(255,255,255,0.96)",
            }}
          >
            <Typography variant="h4" fontWeight={800} textAlign="center">
              Welcome Back
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              textAlign="center"
              sx={{ mb: 3 }}
            >
              Login to continue your dance journey
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleLogin} noValidate>
              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                Username / Email address
              </Typography>
              <TextField
                fullWidth
                type="text"
                placeholder="Enter your username or email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                sx={{ mb: 2 }}
                required
              />

              <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                Password
              </Typography>
              <TextField
                fullWidth
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                sx={{ mb: 1 }}
                required
              />

              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ mb: 2 }}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      size="small"
                    />
                  }
                  label={<Typography variant="body2">Remember me</Typography>}
                />
                <MuiLink href="#" variant="body2" underline="hover">
                  Forgot password?
                </MuiLink>
              </Stack>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                color="secondary"
                size="large"
                sx={{ color: "#1a1a1a", fontWeight: 700, py: 1.3, mb: 2 }}
              >
                Login
              </Button>

              <Typography variant="body2" sx={{ mt: 2, textAlign: "center" }}>
                New here?{" "}
                <MuiLink component={RouterLink} to="/signup" color="secondary">
                  Create an account
                </MuiLink>
              </Typography>
            </Box>
          </Paper>
        </Container>
      </Box>
    </Layout>
  );
}