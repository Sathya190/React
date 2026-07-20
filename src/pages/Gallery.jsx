import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Box, Container, Typography, Grid, Card, CardMedia, CardContent, Button } from "@mui/material";
import Layout from "../components/Layout";

import dance from "../assets/images/dance.png";
import sa from "../assets/images/sa.png";
import karagam from "../assets/images/karagam.png";
import dance1 from "../assets/images/dance1.jpg";
import dance2 from "../assets/images/dance2.jpg";
import western from "../assets/images/western.png";

const gallery = [
  { img: dance, title: "Bharatanatyam Performance" },
  { img: sa, title: "Western Dance Show" },
  { img: karagam, title: "Folk Dance Festival" },
  { img: dance1, title: "Hip Hop Practice" },
  { img: dance2, title: "Annual Day Performance" },
  { img: western, title: "Dance Competition" },
];

export default function Gallery() {
  return (
    <Layout>
      <Box sx={{ bgcolor: "#1a1a1a", color: "#fff", textAlign: "center", py: 8 }}>
        <Container>
          <Typography variant="h3" fontWeight={800}>Dance Gallery</Typography>
          <Typography variant="h6" sx={{ mt: 1, opacity: 0.85 }}>
            Explore memorable moments from our dance classes, cultural events, and stage performances.
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {gallery.map((g) => (
            <Grid item xs={12} sm={6} md={4} key={g.title}>
              <Card sx={{ height: "100%" }}>
                <CardMedia component="img" height="250" image={g.img} alt={g.title} sx={{ objectFit: "cover" }} />
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography variant="subtitle1">{g.title}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ bgcolor: "grey.100", py: 8 }}>
        <Container sx={{ textAlign: "center" }}>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Performance Highlights
          </Typography>
          <Typography sx={{ mb: 4 }}>
            Watch some of our students' best performances and stage shows.
          </Typography>
          <Box sx={{ position: "relative", pt: "56.25%", boxShadow: 4, borderRadius: 1, overflow: "hidden" }}>
            <Box
              component="iframe"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Dance Performance"
              allowFullScreen
              sx={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: 0 }}
            />
          </Box>
        </Container>
      </Box>

      <Container sx={{ py: 8, textAlign: "center" }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Become a Part of Our Dance Family
        </Typography>
        <Typography sx={{ mb: 4 }}>
          Join Sathya Rhythm Dance Academy and create unforgettable memories through dance.
        </Typography>
        <Button component={RouterLink} to="/login" variant="contained" color="primary" size="large">
          Join Now
        </Button>
      </Container>
    </Layout>
  );
}