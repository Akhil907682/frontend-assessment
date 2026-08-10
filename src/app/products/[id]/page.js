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
  CardMedia,
  Rating,
  Chip,
  Divider,
  AppBar,
  Toolbar,
} from "@mui/material";
import useAuthStore from "../../../store/useAuthStore";
import useProductsStore from "../../../store/useProductsStore";

export default function ProductDetails() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;
  const logout = useAuthStore((state) => state.logout);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const product = useProductsStore((state) => state.selectedProduct);
  const loading = useProductsStore((state) => state.loading);
  const error = useProductsStore((state) => state.error);
  const fetchProductById = useProductsStore((state) => state.fetchProductById);

  // Auth & Mount states
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [activeImage, setActiveImage] = useState("");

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

  // Fetch product details
  useEffect(() => {
    if (checkingAuth || !id) return;

    const loadProduct = async () => {
      try {
        const data = await fetchProductById(id);
        // Set first image as default active image
        if (data.images && data.images.length > 0) {
          setActiveImage(data.images[0]);
        } else {
          setActiveImage(data.thumbnail || "");
        }
      } catch (err) {
        // Handled inside store
      }
    };

    loadProduct();
  }, [checkingAuth, id, fetchProductById]);

  const handleLogout = () => {
    logout();
    router.replace("/");
  };

  if (!mounted || checkingAuth || loading) {
    return (
      <Container sx={{ mt: 5, textAlign: "center" }}>
        <Typography variant="h5">Loading Product Details...</Typography>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container sx={{ mt: 5 }}>
        <Typography color="error" variant="h6" sx={{ mb: 2 }}>
          {error || "Product not found"}
        </Typography>
        <Button variant="contained" onClick={() => router.push("/products")}>
          ← Back to Products
        </Button>
      </Container>
    );
  }

  // Stock status color helper
  const getStockColor = (status, qty) => {
    const s = status?.toLowerCase() || "";
    if (s === "out of stock" || qty === 0) return "error";
    if (qty < 10 || s === "low stock") return "warning";
    return "success";
  };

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

      <Container maxWidth="lg">
        {/* Back Button */}
        <Button
          variant="outlined"
          onClick={() => router.push("/products")}
          sx={{ mb: 3, bgcolor: "white" }}
        >
          ← Back to Products
        </Button>

        <Paper elevation={3} sx={{ p: { xs: 3, sm: 4 }, borderRadius: 2 }}>
          <Grid container spacing={5}>
            {/* Left Column: Image Gallery */}
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  border: "1px solid #e0e0e0",
                  borderRadius: 2,
                  p: 2,
                  bgcolor: "#fafafa",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: { xs: 280, sm: 400 },
                  mb: 2,
                }}
              >
                <CardMedia
                  component="img"
                  image={activeImage || "https://via.placeholder.com/400"}
                  alt={product.title}
                  sx={{
                    maxHeight: "100%",
                    maxWidth: "100%",
                    objectFit: "contain",
                  }}
                />
              </Box>

              {/* Thumbnail Previews */}
              {product.images && product.images.length > 1 && (
                <Grid container spacing={1} justifyContent="center">
                  {product.images.map((img, idx) => (
                    <Grid item key={idx}>
                      <Box
                        onClick={() => setActiveImage(img)}
                        sx={{
                          width: { xs: 55, sm: 70 },
                          height: { xs: 55, sm: 70 },
                          border: `2px solid ${activeImage === img ? "#1976d2" : "#e0e0e0"}`,
                          borderRadius: 1,
                          cursor: "pointer",
                          p: 0.5,
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          bgcolor: "white",
                          transition: "border-color 0.2s",
                          "&:hover": {
                            borderColor: "#1976d2",
                          },
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img}
                          alt={`${product.title} view ${idx + 1}`}
                          style={{
                            maxHeight: "100%",
                            maxWidth: "100%",
                            objectFit: "contain",
                          }}
                        />
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Grid>

            {/* Right Column: Product Info */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
                <Chip label={product.category} color="primary" sx={{ textTransform: "capitalize" }} />
                {product.brand && <Chip label={product.brand} variant="outlined" />}
              </Box>

              <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom sx={{ fontSize: { xs: "1.8rem", sm: "2.125rem" } }}>
                {product.title}
              </Typography>

              {/* Rating */}
              <Box sx={{ display: "flex", alignItems: "center", mb: 3, gap: 1 }}>
                <Rating value={product.rating} readOnly precision={0.1} />
                <Typography variant="body1" fontWeight="bold">
                  {product.rating}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  ({product.reviews?.length || 0} customer reviews)
                </Typography>
              </Box>

              {/* Price section */}
              <Box sx={{ mb: 3, p: 2, bgcolor: "#f8f9fa", borderRadius: 2, display: "flex", alignItems: "baseline", gap: 2 }}>
                <Typography variant="h4" color="primary" fontWeight="bold">
                  ${product.price}
                </Typography>
                {product.discountPercentage > 0 && (
                  <>
                    <Typography variant="body1" color="text.secondary" sx={{ textDecoration: "line-through" }}>
                      ${((product.price * 100) / (100 - product.discountPercentage)).toFixed(2)}
                    </Typography>
                    <Typography variant="body2" color="error.main" fontWeight="bold">
                      ({product.discountPercentage}% OFF)
                    </Typography>
                  </>
                )}
              </Box>

              {/* Stock status */}
              <Box sx={{ mb: 3, display: "flex", alignItems: "center", gap: 1 }}>
                <Typography variant="subtitle1" fontWeight="bold">Availability:</Typography>
                <Chip
                  label={product.availabilityStatus || (product.stock > 0 ? "In Stock" : "Out of Stock")}
                  color={getStockColor(product.availabilityStatus, product.stock)}
                  size="small"
                  sx={{ fontWeight: "bold" }}
                />
                <Typography variant="body2" color="text.secondary">
                  ({product.stock} items available)
                </Typography>
              </Box>

              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Description
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph>
                {product.description}
              </Typography>

              <Divider sx={{ my: 3 }} />

              {/* Technical Specifications */}
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                Specifications
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">SKU</Typography>
                  <Typography variant="body1" fontWeight="medium">{product.sku || "N/A"}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Weight</Typography>
                  <Typography variant="body1" fontWeight="medium">
                    {product.weight ? `${product.weight}g` : "N/A"}
                  </Typography>
                </Grid>
                {product.dimensions && (
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">Dimensions (W x H x D)</Typography>
                    <Typography variant="body1" fontWeight="medium">
                      {product.dimensions.width} x {product.dimensions.height} x {product.dimensions.depth} cm
                    </Typography>
                  </Grid>
                )}
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Warranty</Typography>
                  <Typography variant="body1" fontWeight="medium">{product.warrantyInformation || "N/A"}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Shipping Info</Typography>
                  <Typography variant="body1" fontWeight="medium">{product.shippingInformation || "N/A"}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Return Policy</Typography>
                  <Typography variant="body1" fontWeight="medium">{product.returnPolicy || "N/A"}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Min Order Qty</Typography>
                  <Typography variant="body1" fontWeight="medium">{product.minimumOrderQuantity || "1"}</Typography>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}
