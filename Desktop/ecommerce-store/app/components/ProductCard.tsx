"use client";

import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  category: string;
  categoryEmoji: string;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
}

export function ProductCard({
  product,
  onAddToCart,
  onViewProduct,
}: ProductCardProps) {
  return (
    <div
      onClick={() => onViewProduct(product)}
      style={{
        backgroundColor: "#1e1e1e",
        borderRadius: "16px",
        border: "1px solid #2a2a2a",
        overflow: "hidden",
        cursor: "pointer",
        transition: "all 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.02)";
        e.currentTarget.style.borderColor = "#f97316";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.borderColor = "#2a2a2a";
      }}
    >
      <div
        style={{
          aspectRatio: "1",
          backgroundColor: "#2a2a2a",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "48px",
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>

      <div style={{ padding: "20px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "12px",
                color: "#a1a1aa",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              {product.categoryEmoji} {product.category}
            </p>
            <h3
              style={{
                fontSize: "18px",
                fontWeight: "600",
                margin: "4px 0 0 0",
              }}
            >
              {product.name}
            </h3>
          </div>
          <span style={{ fontSize: "20px", fontWeight: "bold" }}>
            ${product.price}
          </span>
        </div>

        <p style={{ fontSize: "14px", color: "#a1a1aa", margin: "8px 0" }}>
          {product.description}
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            margin: "12px 0",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ color: "#facc15" }}>★</span>
            <span style={{ fontSize: "14px" }}>{product.rating}</span>
            <span style={{ fontSize: "12px", color: "#71717a" }}>
              ({product.reviews})
            </span>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          disabled={!product.inStock}
          style={{
            width: "100%",
            padding: "10px",
            fontSize: "14px",
            backgroundColor: product.inStock ? "#f97316" : "#3f3f46",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: product.inStock ? "pointer" : "not-allowed",
            opacity: product.inStock ? 1 : 0.5,
            transition: "background-color 0.2s",
          }}
          onMouseEnter={(e) => {
            if (product.inStock) {
              e.currentTarget.style.backgroundColor = "#ea580c";
            }
          }}
          onMouseLeave={(e) => {
            if (product.inStock) {
              e.currentTarget.style.backgroundColor = "#f97316";
            }
          }}
        >
          {product.inStock ? "Add to Cart" : "Sold Out"}
        </button>
      </div>
    </div>
  );
}
