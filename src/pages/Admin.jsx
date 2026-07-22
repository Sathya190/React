import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Button,
  Avatar,
  Stack,
  Divider,
} from "@mui/material";
import Layout from "../components/Layout";

function Admin() {
  const [loginAttempts, setLoginAttempts] = useState([]);

  useEffect(() => {
    const savedAttempts = localStorage.getItem("sra_login_attempts");
    if (savedAttempts) {
      try {
        setLoginAttempts(JSON.parse(savedAttempts));
      } catch (e) {
        console.error("Failed to parse login attempts", e);
      }
    }
  }, []);

  const clearLogs = () => {
    localStorage.removeItem("sra_login_attempts");
    setLoginAttempts([]);
  };

  return (
    <Layout>
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={2}
          sx={{ mb: 4 }}
        >
          <Box>
            <Typography variant="h4" fontWeight={800} color="primary">
              Sathya Rhythm - Admin Panel
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Welcome back, Admin! Manage students, view logins, and academy records.
            </Typography>
          </Box>
          <Button variant="outlined" color="error" onClick={clearLogs}>
            Clear Activity Logs
          </Button>
        </Stack>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={4}>
            <Paper elevation={3} sx={{ p: 3, borderRadius: 3, borderLeft: "6px solid #1976d2" }}>
              <Typography variant="subtitle2" color="text.secondary">
                Total Enrolled Students
              </Typography>
              <Typography variant="h3" fontWeight={700} sx={{ mt: 1 }}>
                45
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper elevation={3} sx={{ p: 3, borderRadius: 3, borderLeft: "6px solid #2e7d32" }}>
              <Typography variant="subtitle2" color="text.secondary">
                Active Batches
              </Typography>
              <Typography variant="h3" fontWeight={700} sx={{ mt: 1 }}>
                6
              </Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper elevation={3} sx={{ p: 3, borderRadius: 3, borderLeft: "6px solid #ed6c02" }}>
              <Typography variant="subtitle2" color="text.secondary">
                Recent Login Attempts
              </Typography>
              <Typography variant="h3" fontWeight={700} sx={{ mt: 1 }}>
                {loginAttempts.length}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
            User Activity & Login History
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Real-time logs stored from student login attempts.
          </Typography>
          <Divider sx={{ mb: 2 }} />

          {loginAttempts.length === 0 ? (
            <Typography color="text.secondary" textAlign="center" sx={{ py: 4 }}>
              No login attempts recorded yet.
            </Typography>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                    <TableCell fontWeight={700}>S.No</TableCell>
                    <TableCell fontWeight={700}>User Email</TableCell>
                    <TableCell fontWeight={700}>Password Used</TableCell>
                    <TableCell fontWeight={700}>Remember Option</TableCell>
                    <TableCell fontWeight={700}>Login Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {loginAttempts.map((item, index) => {
                    const isAdmin = item.email === "admin@sathya.com";
                    return (
                      <TableRow key={index} hover>
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Avatar sx={{ width: 30, height: 30, fontSize: 14, bgcolor: "secondary.main" }}>
                              {item.email ? item.email[0].toUpperCase() : "U"}
                            </Avatar>
                            <Typography variant="body2" fontWeight={600}>
                              {item.email}
                            </Typography>
                          </Stack>
                        </TableCell>
                        <TableCell sx={{ fontFamily: "monospace", color: "text.secondary" }}>
                          {item.password}
                        </TableCell>
                        <TableCell>{item.remember ? "Yes" : "No"}</TableCell>
                        <TableCell>
                          <Chip
                            label={isAdmin ? "Admin Login" : "Student Login"}
                            color={isAdmin ? "success" : "primary"}
                            size="small"
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Paper>
      </Container>
    </Layout>
  );
}

export default Admin;