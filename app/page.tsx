"use client";

import { useState } from "react";
import { products } from "./data/products";
import { ProductCard } from "./components/ProductCard";
import { Cart } from "./components/Cart";
import { ProductDetail } from "./components/ProductDetail";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const addToCart = (product: any) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
        },
      ];
    });
  };

  const removeFromCart = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item)),
    );
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0a0a0a",
        color: "#ffffff",
      }}
    >
      {/* Header */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          backgroundColor: "rgba(10,10,10,0.9)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #1a1a1a",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontSize: "24px", fontWeight: "bold" }}>
            Shop<span style={{ color: "#f97316" }}>.</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
            <nav
              style={{
                display: "flex",
                alignItems: "center",
                gap: "24px",
                fontSize: "14px",
                color: "#a1a1aa",
              }}
            >
              <a href="#" style={{ color: "white", textDecoration: "none" }}>
                Home
              </a>
              <a href="#" style={{ color: "#a1a1aa", textDecoration: "none" }}>
                Products
              </a>
              <a href="#" style={{ color: "#a1a1aa", textDecoration: "none" }}>
                About
              </a>
            </nav>
            <button
              onClick={() => setIsCartOpen(true)}
              style={{
                position: "relative",
                padding: "8px 12px",
                background: "none",
                border: "none",
                color: "white",
                cursor: "pointer",
                fontSize: "20px",
              }}
            >
              🛒
              {cartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-4px",
                    right: "-4px",
                    width: "20px",
                    height: "20px",
                    backgroundColor: "#f97316",
                    color: "white",
                    fontSize: "10px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section
        style={{
          paddingTop: "120px",
          paddingBottom: "64px",
          paddingLeft: "24px",
          paddingRight: "24px",
          textAlign: "center",
          backgroundColor: "#0a0a0a",
          borderBottom: "1px solid #1a1a1a",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(3rem, 8vw, 5rem)",
            fontWeight: "bold",
            letterSpacing: "-0.02em",
          }}
        >
          Premium <span style={{ color: "#f97316" }}>Goods</span>
        </h1>
        <p
          style={{
            color: "#a1a1aa",
            marginTop: "16px",
            maxWidth: "560px",
            marginLeft: "auto",
            marginRight: "auto",
            fontSize: "18px",
          }}
        >
          Curated essentials for work, travel, and daily life.
        </p>
      </section>

      {/* Products Grid */}
      <section
        style={{ maxWidth: "1280px", margin: "0 auto", padding: "48px 24px" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "24px",
          }}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              onViewProduct={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          padding: "48px 24px",
          borderTop: "1px solid #1a1a1a",
          textAlign: "center",
          fontSize: "14px",
          color: "#71717a",
        }}
      >
        <p>Shop. — Premium goods for modern living</p>
        <div style={{ marginTop: "8px", fontSize: "12px", color: "#52525b" }}>
          Built with Next.js · React · TypeScript
        </div>
      </footer>

      {/* Cart */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />

      {/* Product Detail */}
      <ProductDetail
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />
    </div>
  );
}
