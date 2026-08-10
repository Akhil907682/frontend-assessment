"use client";

import {
  Button,
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  AppBar,
  Toolbar,
} from "@mui/material";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import useAuthStore from "../../store/useAuthStore";

export default function Dashboard() {
  const router = useRouter();
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const handler = setTimeout(() => {
      setMounted(true);

      if (!isAuthenticated) {
        router.replace("/");
        return;
      }

      setCheckingAuth(false);
    }, 0);

    return () => clearTimeout(handler);
  }, [router, isAuthenticated]);

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  if (!mounted || checkingAuth) {
    return (
      <Container sx={{ mt: 5, textAlign: "center" }}>
        <Typography variant="h5">Loading Dashboard...</Typography>
      </Container>
    );
  }

  return (
    <Box sx={{ flexGrow: 1, minHeight: "100vh", bgcolor: "#fff5e6", pb: 5 }}>
      {/* Shared Navigation Header */}
      <AppBar position="static" sx={{ mb: 4, bgcolor: "#1976d2" }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: "bold" }}>
            Admin Panel
          </Typography>
          <Button color="inherit" onClick={() => router.push("/dashboard")} sx={{ mr: 1, borderBottom: "2px solid white", borderRadius: 0 }}>
            Dashboard
          </Button>
          <Button color="inherit" onClick={() => router.push("/users")} sx={{ mr: 1 }}>
            Users
          </Button>
          <Button color="inherit" onClick={() => router.push("/products")} sx={{ mr: 2 }}>
            Products
          </Button>
          <Button variant="outlined" color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        {/* Welcome Section */}
        <Paper elevation={3} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Welcome, {user?.firstName || "Admin"}!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            You are logged in as the system administrator. Use the dashboard to manage system users and view the store inventory catalog.
          </Typography>
        </Paper>

        {/* Dashboard Grid */}
        <Grid container spacing={3}>
          {/* Manage Users Card */}
          <Grid item xs={12} sm={6}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Typography variant="h5" component="h2" fontWeight="bold" gutterBottom>
                  Users Management
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Search and paginate through the registered client base. View complete profile profiles, perform inline details updates, or delete users.
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={() => router.push("/users")}
                  fullWidth
                >
                  Manage Users
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Manage Products Card */}
          <Grid item xs={12} sm={6}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Typography variant="h5" component="h2" fontWeight="bold" gutterBottom>
                  Products Catalog
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Browse through inventory products, search titles, filter by category slugs, page results, and view rich detailed specifications and galleries.
                </Typography>
                <Button
                  variant="contained"
                  color="success"
                  onClick={() => router.push("/products")}
                  fullWidth
                >
                  Manage Products
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}