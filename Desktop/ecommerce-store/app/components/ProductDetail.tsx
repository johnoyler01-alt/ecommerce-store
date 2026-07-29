"use client";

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

interface ProductDetailProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductDetail({
  product,
  onClose,
  onAddToCart,
}: ProductDetailProps) {
  if (!product) return null;

  return (
    <>
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(4px)",
          zIndex: 999,
        }}
        onClick={onClose}
      />
      <div
        style={{
          position: "fixed",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "24px",
        }}
      >
        <div
          style={{
            backgroundColor: "#18181b",
            borderRadius: "16px",
            maxWidth: "600px",
            width: "100%",
            border: "1px solid #2a2a2a",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              aspectRatio: "1.5",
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

          <div style={{ padding: "24px" }}>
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
                <h2
                  style={{
                    fontSize: "24px",
                    fontWeight: "bold",
                    margin: "4px 0 0 0",
                  }}
                >
                  {product.name}
                </h2>
              </div>
              <span style={{ fontSize: "28px", fontWeight: "bold" }}>
                ${product.price}
              </span>
            </div>

            <p style={{ fontSize: "16px", color: "#a1a1aa", margin: "16px 0" }}>
              {product.description}
            </p>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                margin: "16px 0",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "4px" }}
              >
                <span style={{ color: "#facc15" }}>★</span>
                <span style={{ fontSize: "14px" }}>{product.rating}</span>
                <span style={{ fontSize: "12px", color: "#71717a" }}>
                  ({product.reviews} reviews)
                </span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "12px" }}>
              <button
                onClick={onClose}
                style={{
                  flex: 1,
                  padding: "12px",
                  fontSize: "14px",
                  backgroundColor: "#2a2a2a",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Close
              </button>
              <button
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                disabled={!product.inStock}
                style={{
                  flex: 2,
                  padding: "12px",
                  fontSize: "14px",
                  backgroundColor: product.inStock ? "#f97316" : "#3f3f46",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: product.inStock ? "pointer" : "not-allowed",
                  opacity: product.inStock ? 1 : 0.5,
                }}
              >
                {product.inStock ? "Add to Cart" : "Sold Out"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
