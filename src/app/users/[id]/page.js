"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Container,
  Paper,
  Box,
  Typography,
  Button,
  Grid,
  Avatar,
  Divider,
  Card,
  CardContent,
  AppBar,
  Toolbar,
} from "@mui/material";
import useAuthStore from "../../../store/useAuthStore";
import useUsersStore from "../../../store/useUsersStore";

export default function UserDetails() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;
  const logout = useAuthStore((state) => state.logout);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const user = useUsersStore((state) => state.selectedUser);
  const loading = useUsersStore((state) => state.loading);
  const error = useUsersStore((state) => state.error);
  const fetchUserById = useUsersStore((state) => state.fetchUserById);

  const [mounted, setMounted] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Check auth and mounting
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

  // Fetch user details
  useEffect(() => {
    if (checkingAuth || !id) return;

    const loadUser = async () => {
      try {
        await fetchUserById(id);
      } catch (err) {
        // Handled inside store
      }
    };

    loadUser();
  }, [checkingAuth, id, fetchUserById]);

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  if (!mounted || checkingAuth || loading) {
    return (
      <Container sx={{ mt: 5, textAlign: "center" }}>
        <Typography variant="h5">Loading User Details...</Typography>
      </Container>
    );
  }

  if (error || !user) {
    return (
      <Container sx={{ mt: 5 }}>
        <Typography color="error" variant="h6" sx={{ mb: 2 }}>
          {error || "User not found"}
        </Typography>
        <Button variant="contained" onClick={() => router.push("/users")}>
          ← Back to Users
        </Button>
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
          <Button color="inherit" onClick={() => router.push("/dashboard")} sx={{ mr: 1 }}>
            Dashboard
          </Button>
          <Button color="inherit" onClick={() => router.push("/users")} sx={{ mr: 1, borderBottom: "2px solid white", borderRadius: 0 }}>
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
        {/* Back Button */}
        <Button
          variant="outlined"
          onClick={() => router.push("/users")}
          sx={{ mb: 3, bgcolor: "white" }}
        >
          ← Back to Users
        </Button>

        {/* Main Profile Header */}
        <Paper elevation={3} sx={{ p: { xs: 3, sm: 4 }, mb: 4, borderRadius: 2 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} sm={3} display="flex" justifyContent="center">
              <Avatar
                src={user.image}
                alt={`${user.firstName} ${user.lastName}`}
                sx={{ width: 120, height: 120, border: "2px solid #1976d2" }}
              />
            </Grid>
            <Grid item xs={12} sm={9} sx={{ textAlign: { xs: "center", sm: "left" } }}>
              <Typography variant="h4" fontWeight="bold">
                {user.firstName} {user.lastName}
              </Typography>
              <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>
                @{user.username} • {user.company?.title || "Staff"}
              </Typography>
              <Typography variant="body1" sx={{ mb: 0.5 }}>
                <strong>Email:</strong> {user.email}
              </Typography>
              <Typography variant="body1">
                <strong>Phone:</strong> {user.phone}
              </Typography>
            </Grid>
          </Grid>
        </Paper>

        {/* Details Sections */}
        <Grid container spacing={3}>
          {/* Personal Details */}
          <Grid item xs={12} md={6}>
            <Card elevation={2} sx={{ height: "100%" }}>
              <CardContent>
                <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
                  Personal Details
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">Age</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.age}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">Gender</Typography>
                    <Typography variant="body1" fontWeight="medium" sx={{ textTransform: "capitalize" }}>
                      {user.gender}
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">Birth Date</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.birthDate}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">Blood Group</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.bloodGroup}</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">University</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.university || "N/A"}</Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Professional Details */}
          <Grid item xs={12} md={6}>
            <Card elevation={2} sx={{ height: "100%" }}>
              <CardContent>
                <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
                  Professional Details
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">Company Name</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.company?.name || "N/A"}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">Department</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.company?.department || "N/A"}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">Job Title</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.company?.title || "N/A"}</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">Office Address</Typography>
                    <Typography variant="body1" fontWeight="medium">
                      {user.company?.address
                        ? `${user.company.address.address}, ${user.company.address.city}, ${user.company.address.state}`
                        : "N/A"}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Address Info */}
          <Grid item xs={12} md={6}>
            <Card elevation={2} sx={{ height: "100%" }}>
              <CardContent>
                <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
                  Address & Location
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">Street Address</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.address?.address || "N/A"}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">City</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.address?.city || "N/A"}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">State</Typography>
                    <Typography variant="body1" fontWeight="medium">
                      {user.address?.state} ({user.address?.stateCode || "N/A"})
                    </Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">Postal Code</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.address?.postalCode || "N/A"}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">Country</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.address?.country || "United States"}</Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Security & Account Details */}
          <Grid item xs={12} md={6}>
            <Card elevation={2} sx={{ height: "100%" }}>
              <CardContent>
                <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
                  Account Details
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">IP Address</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.ip || "N/A"}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">MAC Address</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.macAddress || "N/A"}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">Card Type</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.bank?.cardType || "N/A"}</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="body2" color="text.secondary">Currency</Typography>
                    <Typography variant="body1" fontWeight="medium">{user.bank?.currency || "N/A"}</Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
