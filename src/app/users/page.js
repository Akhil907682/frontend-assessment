"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useUsersStore from "../../store/useUsersStore";
import useAuthStore from "../../store/useAuthStore";

import {
  Button,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  TextField,
  TablePagination,
  Box,
  LinearProgress,
  AppBar,
  Toolbar,
} from "@mui/material";

export default function Users() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const logout = useAuthStore((state) => state.logout);

  const {
    users,
    loading,
    initialLoading,
    error,
    page,
    rowsPerPage,
    total,
    searchQuery,
    debouncedQuery,
    setSearchQuery,
    setDebouncedQuery,
    setPage,
    setRowsPerPage,
    fetchUsers,
    deleteUser,
    editUser,
  } = useUsersStore();

  // Authentication check
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const handler = setTimeout(() => {
      setMounted(true);
      const token = localStorage.getItem("token");
      if (!token) {
        router.replace("/");
        return;
      }
      setCheckingAuth(false);
    }, 0);

    return () => clearTimeout(handler);
  }, [router]);

  // DELETE USER
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    const success = await deleteUser(id);
    if (success) {
      alert("User deleted successfully!");
    } else {
      alert("Failed to delete user");
    }
  };

  // EDIT USER
  const handleEdit = async (user) => {
    const name = window.prompt("Enter new name:", user.firstName);

    if (name === null) return;

    const email = window.prompt("Enter new email:", user.email);

    if (email === null) return;

    const success = await editUser(user.id, {
      firstName: name,
      email: email,
    });

    if (success) {
      alert("User updated successfully!");
    } else {
      alert("Failed to update user");
    }
  };

  // Debounce search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 400);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery, setDebouncedQuery]);

  // FETCH USERS
  useEffect(() => {
    if (checkingAuth) return;
    fetchUsers();
  }, [checkingAuth, debouncedQuery, page, rowsPerPage, fetchUsers]);

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
  };

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  // LOADING STATE (Initial)
  if (!mounted || checkingAuth || initialLoading) {
    return (
      <Container sx={{ mt: 5, textAlign: "center" }}>
        <Typography variant="h5">Loading Users...</Typography>
      </Container>
    );
  }

  // ERROR STATE
  if (error) {
    return (
      <Container sx={{ mt: 5 }}>
        <Typography color="error" variant="h6" sx={{ mb: 2 }}>
          {error}
        </Typography>
        <Button variant="contained" onClick={() => router.replace("/dashboard")}>
          Back to Dashboard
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

      <Container maxWidth="xl">
        <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, borderRadius: 2 }}>
          {/* Header Row */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "stretch", md: "center" },
              gap: 2,
              mb: 4,
            }}
          >
            <Box>
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                Users Management
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Search, view profiles, paginate, update names/emails, or delete client profiles.
              </Typography>
            </Box>

            <TextField
              label="Search Users"
              placeholder="Search by name..."
              variant="outlined"
              size="small"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ minWidth: { xs: "100%", md: 280 } }}
            />
          </Box>

          {/* Background loading indicator */}
          {loading && <LinearProgress sx={{ mb: 3, borderRadius: 1 }} />}

          {/* Table wrapper with overflow scrolling for mobile screens */}
          <TableContainer sx={{ width: "100%", overflowX: "auto", border: "1px solid #e0e0e0", borderRadius: 1 }}>
            <Table sx={{ minWidth: 650 }}>
              <TableHead sx={{ bgcolor: "#fafafa" }}>
                <TableRow>
                  <TableCell><strong>ID</strong></TableCell>
                  <TableCell><strong>Name</strong></TableCell>
                  <TableCell><strong>Email</strong></TableCell>
                  <TableCell><strong>Gender</strong></TableCell>
                  <TableCell><strong>Phone</strong></TableCell>
                  <TableCell><strong>Company</strong></TableCell>
                  <TableCell align="center"><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      <Typography sx={{ py: 4 }} color="textSecondary">
                        No users found.
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  users.map((user) => (
                    <TableRow key={user.id} hover>
                      <TableCell>{user.id}</TableCell>
                      <TableCell fontWeight="medium">
                        {user.firstName} {user.lastName}
                      </TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell sx={{ textTransform: "capitalize" }}>
                        {user.gender}
                      </TableCell>
                      <TableCell>{user.phone}</TableCell>
                      <TableCell>{user.company?.name || "N/A"}</TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
                          <Button
                            variant="outlined"
                            size="small"
                            color="primary"
                            onClick={() => router.push(`/users/${user.id}`)}
                          >
                            View
                          </Button>
                          <Button
                            variant="outlined"
                            size="small"
                            color="warning"
                            onClick={() => handleEdit(user)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="contained"
                            color="error"
                            size="small"
                            onClick={() => handleDelete(user.id)}
                          >
                            Delete
                          </Button>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            rowsPerPageOptions={[5, 10, 25, 50]}
            component="div"
            count={total}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            sx={{ mt: 3 }}
          />
        </Paper>
      </Container>
    </Box>
  );
}