import React from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Box, Container, Typography, Grid, Card, CardMedia, CardContent, Button,
  Table, TableHead, TableBody, TableRow, TableCell, Paper, TableContainer,
} from "@mui/material";
import Layout from "../components/Layout";

import folk from "../assets/images/folk.png";
import western from "../assets/images/western.png";
import images from "../assets/images/images.png";
import karagam from "../assets/images/karagam.png";

const classList = [
  { img: folk, icon: "🩰", title: "Bharatanatyam", desc: "Learn the traditional Indian classical dance with graceful movements, expressions, and rhythm.", duration: "Duration: 6 Months" },
  { img: western, icon: "💃", title: "Western Dance", desc: "Learn freestyle, jazz, contemporary, and stage performance techniques.", duration: "Duration: 4 Months" },
  { img: images, icon: "🔥", title: "Hip Hop", desc: "Master street dance styles, freestyle movements, locking, popping, and choreography.", duration: "Duration: 3 Months" },
  { img: karagam, icon: "🎭", title: "Folk Dance", desc: "Experience colorful Indian folk traditions with energetic group performances.", duration: "Duration: 2 Months" },
];

const schedule = [
  { style: "Bharatanatyam", days: "Monday - Friday", time: "5:00 PM - 6:30 PM" },
  { style: "Western Dance", days: "Tuesday - Thursday", time: "6:30 PM - 8:00 PM" },
  { style: "Hip Hop", days: "Wednesday - Saturday", time: "4:00 PM - 5:30 PM" },
  { style: "Folk Dance", days: "Saturday & Sunday", time: "10:00 AM - 12:00 PM" },
];

export default function Classes() {
  return (
    <Layout>
      <Box sx={{ bgcolor: "#1a1a1a", color: "#fff", textAlign: "center", py: 8 }}>
        <Container>
          <Typography variant="h3" fontWeight={800}>Our Dance Classes</Typography>
          <Typography variant="h6" sx={{ mt: 1, opacity: 0.85 }}>
            Learn from professional instructors and express yourself through dance.
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {classList.map((c) => (
            <Grid item xs={12} sm={6} md={3} key={c.title}>
              <Card sx={{ height: "100%" }}>
                <CardMedia component="img" height="220" image={c.img} alt={c.title} sx={{ objectFit: "cover" }} />
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography variant="h6">{c.icon} {c.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ my: 1 }}>{c.desc}</Typography>
                  <Typography variant="subtitle2" color="error.main">{c.duration}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: "grey.100", py: 8 }}>
        <Container>
          <Typography variant="h4" fontWeight={700} textAlign="center" sx={{ mb: 4 }}>
            Class Schedule
          </Typography>
          <TableContainer component={Paper} elevation={3}>
            <Table>
              <TableHead sx={{ bgcolor: "#1a1a1a" }}>
                <TableRow>
                  <TableCell sx={{ color: "#fff" }}>Dance Style</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Days</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Time</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {schedule.map((row) => (
                  <TableRow key={row.style} hover>
                    <TableCell>{row.style}</TableCell>
                    <TableCell>{row.days}</TableCell>
                    <TableCell>{row.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Container>
      </Box>

      <Container sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Ready to Start Your Dance Journey?
        </Typography>
        <Typography sx={{ mb: 4 }}>
          Join Sathya Rhythm Dance Academy today and learn from experienced instructors.
        </Typography>
        <Button component={RouterLink} to="/login" variant="contained" color="primary" size="large">
          Join Now
        </Button>
      </Container>
    </Layout>
  );
}