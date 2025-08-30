"use client";

import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Chip,
} from "@mui/material";
import { PhotoCamera, Save, Cancel } from "@mui/icons-material";
import { motion } from "framer-motion";
import { useLanguage } from "../../contexts/LanguageContext";
import axios from "axios";
import { useRef } from "react";
import { LoadingButton } from "@mui/lab";
import useToast from "../../hooks/useToast";

const AddProduct = () => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState({
    name: "",
    image: "",
    price: "",
    category: "",
  });

  const [newTag, setNewTag] = useState("");

  const categories = ["Bagel", "Sandwich", "Focaccia", "Cake", "Pastry"];

  const handleInputChange = (field, value) => {
    setProduct((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const addTag = () => {
    if (newTag.trim() && !product.tags.includes(newTag.trim())) {
      setProduct((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()],
      }));
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove) => {
    setProduct((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current.click(); // programmatically open file picker
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      // console.log("Selected file:", file);
      setProduct((prev) => ({ ...prev, image: file }));
    }
  };
  const { showSuccess, showError } = useToast();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); // start loading

    try {
      const formData = new FormData();
      formData.append("name", product.name);
      formData.append("price", product.price);
      formData.append("category", product.category);
      if (product.image) {
        formData.append("image", product.image);
      }

      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/api/products`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      showSuccess("Product added successfully!");
      console.log("✅ Product added:", response.data);

      setProduct({
        name: "",
        price: "",
        category: "",
        image: null,
      });
    } catch (error) {
      console.error("❌ Error adding product:", error);
      showError("Something went wrong!");
    } finally {
      setLoading(false); // stop loading whether success or error
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Add New Product
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Create a new product for your store
        </Typography>

        <Paper sx={{ p: 3 }}>
          <form onSubmit={handleSubmit}>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 3,
              }}
            >
              {/* Left Section */}
              <Box
                sx={{
                  flex: { xs: "1 1 100%", md: "2 3" },
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
                <TextField
                  fullWidth
                  label="Product Name"
                  value={product.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  required
                />

                {/* Price & Stock */}
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                  <TextField
                    fullWidth
                    label="Price"
                    type="number"
                    value={product.price}
                    onChange={(e) => handleInputChange("price", e.target.value)}
                    InputProps={{ startAdornment: "$" }}
                    sx={{ flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)" } }}
                  />
                </Box>

                {/* Category & SKU */}
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2 }}>
                  <FormControl
                    fullWidth
                    sx={{ flex: { xs: "1 1 100%", sm: "1 1 calc(50% - 8px)" } }}
                  >
                    <InputLabel>Category</InputLabel>
                    <Select
                      value={product.category}
                      label="Category"
                      onChange={(e) =>
                        handleInputChange("category", e.target.value)
                      }
                    >
                      {categories.map((category) => (
                        <MenuItem key={category} value={category}>
                          {category}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>
              </Box>

              {/* Right Section */}
              <Box
                sx={{
                  flex: { xs: "1 1 100%", md: "1 3" },
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                }}
              >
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
                    {product.image ? (
                      // Show preview if an image is selected
                      <Box>
                        <img
                          src={URL.createObjectURL(product.image)}
                          alt="Preview"
                          style={{
                            maxWidth: "100%",
                            maxHeight: 200,
                            borderRadius: 8,
                            objectFit: "cover",
                          }}
                        />
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          mt={1}
                        >
                          {product.image.name}
                        </Typography>
                      </Box>
                    ) : (
                      // Otherwise show upload prompt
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
                      required
                    />
                  </Box>
                </Paper>
              </Box>
              {/* Actions */}
              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  justifyContent: "flex-end",
                  flex: "1 1 100%",
                }}
              >
                {/* <Button type="submit" variant="contained" startIcon={<Save />}>
                  Save Product
                </Button> */}
                <LoadingButton
                  type="submit"
                  variant="contained"
                  loading={loading}
                  startIcon={<Save />}
                >
                  Add Product
                </LoadingButton>
              </Box>
            </Box>
          </form>
        </Paper>
      </Box>
    </motion.div>
  );
};

export default AddProduct;
