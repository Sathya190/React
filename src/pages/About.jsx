import React from "react";
import { Box, Container, Typography, Grid, Card, CardContent } from "@mui/material";
import Layout from "../components/Layout";
import gImg from "../assets/images/g.png";

const highlights = [
  { icon: "🏆", title: "12+ Years", desc: "Of professional dance training experience." },
  { icon: "🎓", title: "500+ Students", desc: "Trained across classical, western and folk styles." },
  { icon: "🎭", title: "Stage Ready", desc: "Regular performances and cultural events." },
];

export default function About() {
  return (
    <Layout>
      <Box sx={{ bgcolor: "#1a1a1a", color: "#fff", textAlign: "center", py: 8 }}>
        <Container>
          <Typography variant="h3" fontWeight={800}>About Us</Typography>
          <Typography variant="h6" sx={{ mt: 1, opacity: 0.85 }}>
            Getting to know Sathya Rhythm Dance Academy
          </Typography>
        </Container>
      </Box>

      <Container sx={{ py: 8 }}>
        <Grid container spacing={5} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Our Story
            </Typography>
            <Typography sx={{ mb: 2 }}>
              Sathya Rhythm Dance Academy was founded with a simple goal: to make
              professional dance training accessible to students of every age and
              background. Based in Madurai, we combine traditional Indian classical
              technique with contemporary styles to build well-rounded performers.
            </Typography>
            <Typography>
              Our experienced instructors focus on rhythm, discipline and stage
              confidence, helping every student grow from their very first class
              to their first performance.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6} textAlign="center">
            <Box component="img" src={gImg} alt="About the academy" sx={{ width: "100%", borderRadius: 2, boxShadow: 4 }} />
          </Grid>
        </Grid>
      </Container>

      <Box sx={{ bgcolor: "grey.100", py: 8 }}>
        <Container>
          <Typography variant="h4" fontWeight={700} textAlign="center" sx={{ mb: 5 }}>
            Why Students Choose Us
          </Typography>
          <Grid container spacing={4}>
            {highlights.map((h) => (
              <Grid item xs={12} md={4} key={h.title}>
                <Card sx={{ textAlign: "center", height: "100%" }}>
                  <CardContent>
                    <Typography variant="h3">{h.icon}</Typography>
                    <Typography variant="h6" sx={{ mt: 1 }}>{h.title}</Typography>
                    <Typography color="text.secondary">{h.desc}</Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Layout>
  );
}