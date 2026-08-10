"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Container,
  Paper,
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Rating,
  Chip,
  TablePagination,
  LinearProgress,
  AppBar,
  Toolbar,
} from "@mui/material";
import useAuthStore from "../../store/useAuthStore";
import useProductsStore from "../../store/useProductsStore";

export default function Products() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  // Authentication check
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Zustand Products state & actions
  const {
    products,
    categories,
    selectedCategory,
    searchQuery,
    debouncedQuery,
    loading,
    initialLoading,
    error,
    page,
    rowsPerPage,
    total,
    setSearchQuery,
    setDebouncedQuery,
    setSelectedCategory,
    setPage,
    setRowsPerPage,
    fetchCategories,
    fetchProducts,
  } = useProductsStore();

  // Check auth and mounting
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

  // Fetch product categories
  useEffect(() => {
    if (checkingAuth) return;
    fetchCategories();
  }, [checkingAuth, fetchCategories]);

  // Debounce search query
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 400);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery, setDebouncedQuery]);

  // Fetch products
  useEffect(() => {
    if (checkingAuth) return;
    fetchProducts();
  }, [checkingAuth, debouncedQuery, selectedCategory, page, rowsPerPage, fetchProducts]);

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleRowsPerPageChange = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  if (!mounted || checkingAuth || initialLoading) {
    return (
      <Container sx={{ mt: 5, textAlign: "center" }}>
        <Typography variant="h5">Loading Products...</Typography>
      </Container>
    );
  }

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
          <Button color="inherit" onClick={() => router.push("/users")} sx={{ mr: 1 }}>
            Users
          </Button>
          <Button color="inherit" onClick={() => router.push("/products")} sx={{ mr: 2, borderBottom: "2px solid white", borderRadius: 0 }}>
            Products
          </Button>
          <Button variant="outlined" color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl">
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
          {/* Header Row */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Products Catalog
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Browse, search, and filter through the store inventory.
            </Typography>
          </Box>

          {/* Filter Controls */}
          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="Search Products"
                placeholder="Search by title..."
                variant="outlined"
                size="small"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <FormControl fullWidth size="small">
                <InputLabel id="category-select-label">Category</InputLabel>
                <Select
                  labelId="category-select-label"
                  id="category-select"
                  value={selectedCategory}
                  label="Category"
                  onChange={handleCategoryChange}
                >
                  <MenuItem value="">
                    <em>All Categories</em>
                  </MenuItem>
                  {categories.map((category) => {
                    const slug = typeof category === "object" ? category.slug : category;
                    const name = typeof category === "object" ? category.name : category;
                    return (
                      <MenuItem key={slug} value={slug}>
                        {name}
                      </MenuItem>
                    );
                  })}
                </Select>
              </FormControl>
            </Grid>
          </Grid>

          {/* Loading Indicator for state changes */}
          {loading && <LinearProgress sx={{ mb: 4, borderRadius: 1 }} />}

          {/* Products Grid */}
          {products.length === 0 ? (
            <Box sx={{ py: 8, textAlign: "center" }}>
              <Typography variant="h6" color="text.secondary">
                No products found matching your criteria.
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {products.map((product) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                  <Card
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      position: "relative",
                      transition: "transform 0.2s, box-shadow 0.2s",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: 6,
                      },
                    }}
                  >
                    {/* Category Chip */}
                    <Chip
                      label={product.category}
                      size="small"
                      sx={{
                        position: "absolute",
                        top: 10,
                        left: 10,
                        zIndex: 1,
                        bgcolor: "rgba(255, 255, 255, 0.95)",
                        fontWeight: "bold",
                        textTransform: "capitalize",
                      }}
                    />
                    
                    {/* Product Image */}
                    <CardMedia
                      component="img"
                      height="200"
                      image={product.thumbnail || "https://via.placeholder.com/200"}
                      alt={product.title}
                      sx={{
                        objectFit: "contain",
                        bgcolor: "#fafafa",
                        p: 2,
                      }}
                    />

                    {/* Card Content */}
                    <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
                      <Typography
                        variant="h6"
                        component="h2"
                        fontWeight="bold"
                        sx={{
                          fontSize: "1rem",
                          lineHeight: "1.4",
                          height: "2.8em",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          mb: 1,
                        }}
                      >
                        {product.title}
                      </Typography>

                      {/* Brand Info (if present) */}
                      {product.brand && (
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          by {product.brand}
                        </Typography>
                      )}

                      <Box sx={{ mt: "auto" }}>
                        {/* Rating */}
                        <Box sx={{ display: "flex", alignItems: "center", mb: 1, gap: 0.5 }}>
                          <Rating
                            value={product.rating}
                            readOnly
                            precision={0.1}
                            size="small"
                          />
                          <Typography variant="body2" color="text.secondary" fontWeight="bold">
                            {product.rating}
                          </Typography>
                        </Box>

                        {/* Price & Action */}
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1 }}>
                          <Typography variant="h6" color="primary" fontWeight="bold">
                            ${product.price}
                          </Typography>
                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => router.push(`/products/${product.id}`)}
                          >
                            View Details
                          </Button>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}

          {/* Table Pagination */}
          <TablePagination
            rowsPerPageOptions={[10, 20, 50]}
            component="div"
            count={total}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
            sx={{ mt: 4 }}
          />
        </Paper>
      </Container>
    </Box>
  );
}
