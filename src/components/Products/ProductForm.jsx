"use client";

import { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  InputAdornment,
  Paper,
  Typography,
} from "@mui/material";
import { AttachMoney, Inventory, PhotoCamera } from "@mui/icons-material";
import { useRef } from "react";

const ProductForm = ({ product, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    image: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) {
      setFormData(product);
    }
  }, [product]);

  const categories = ["Bagel", "Sandwich", "Focaccia"];
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Product name is required";
    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.price || formData.price <= 0)
      newErrors.price = "Valid price is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current.click(); // programmatically open file picker
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // console.log("Selected file:", file);
      setFormData((prev) => ({ ...prev, image: file }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting form with data:", formData);
    if (validateForm()) {
      onSave({
        ...formData,
        price: Number.parseFloat(formData.price),
      });
    }
  };
  

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ pt: 2 }}>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
        }}
      >
        {/* Name */}
        <TextField
          fullWidth
          name="name"
          label="Product Name"
          value={formData.name}
          onChange={handleChange}
          error={!!errors.name}
          helperText={errors.name}
          required
          sx={{ flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 12px)" } }}
        />

        {/* Category */}
        <FormControl
          fullWidth
          error={!!errors.category}
          required
          sx={{ flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 12px)" } }}
        >
          <InputLabel>Category</InputLabel>
          <Select
            name="category"
            value={formData.category}
            label="Category"
            onChange={handleChange}
          >
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Price */}
        <TextField
          fullWidth
          name="price"
          label="Price"
          type="number"
          value={formData.price}
          onChange={handleChange}
          error={!!errors.price}
          helperText={errors.price}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <AttachMoney />
              </InputAdornment>
            ),
          }}
          required
          sx={{ flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 12px)" } }}
        />

        {/* Image */}
        {/* <TextField
          fullWidth
          name="image"
          label="Image URL"
          value={formData.image}
          onChange={handleChange}
          placeholder="https://example.com/image.jpg"
          sx={{ flex: "1 1 100%" }}
        /> */}
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Product Image
          </Typography>
          <Box
            sx={{
              border: "2px dashed #ccc",
              borderRadius: 1,
              p: 3,
              textAlign: "center",
              cursor: "pointer",
            }}
            onClick={handleClick}
          >
            {formData.image ? (
              <Box>
                <img
                  src={
                    typeof formData.image === "string"
                      ?  
                      `${import.meta.env.VITE_API_BASE_URL}/public/${formData.image}`
                      : URL.createObjectURL(formData.image) // if new upload (File object)
                  }
                  alt="Preview"
                  style={{
                    maxWidth: "100%",
                    maxHeight: 200,
                    borderRadius: 8,
                    objectFit: "cover",
                  }}
                />
                <Typography variant="body2" color="text.secondary" mt={1}>
                  {typeof formData.image === "string"
                    ? "Existing image"
                    : formData.image.name}
                </Typography>
              </Box>
            ) : (
              <>
                <PhotoCamera
                  sx={{ fontSize: 48, color: "text.secondary", mb: 1 }}
                />
                <Typography variant="body2" color="text.secondary">
                  Click to upload image
                </Typography>
              </>
            )}

            <input
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              ref={fileInputRef}
              onChange={handleFileChange}
              name="image"
            />
          </Box>
        </Paper>
      </Box>

      <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2, mt: 3 }}>
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="contained">
          {product ? "Update Product" : "Add Product"}
        </Button>
      </Box>
    </Box>
  );
};

export default ProductForm;
