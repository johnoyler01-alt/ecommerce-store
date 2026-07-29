"use client";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: number) => void;
  onUpdateQuantity: (id: number, quantity: number) => void;
}

export function Cart({
  isOpen,
  onClose,
  items,
  onRemove,
  onUpdateQuantity,
}: CartProps) {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  if (!isOpen) return null;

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
          right: 0,
          top: 0,
          height: "100%",
          width: "100%",
          maxWidth: "448px",
          backgroundColor: "#18181b",
          borderLeft: "1px solid #2a2a2a",
          zIndex: 1000,
          padding: "32px 24px",
          overflowY: "auto",
          boxShadow: "-8px 0 30px rgba(0,0,0,0.5)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "32px",
          }}
        >
          <h2 style={{ fontSize: "24px", fontWeight: "bold" }}>Your Cart</h2>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "#a1a1aa",
              fontSize: "24px",
              cursor: "pointer",
              padding: "4px 8px",
            }}
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <div style={{ textAlign: "center", padding: "64px 0" }}>
            <div style={{ fontSize: "64px", marginBottom: "16px" }}>🛒</div>
            <p style={{ color: "#a1a1aa", fontSize: "16px" }}>
              Your cart is empty
            </p>
            <button
              onClick={onClose}
              style={{
                marginTop: "24px",
                padding: "12px 32px",
                backgroundColor: "#f97316",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            <div style={{ marginBottom: "24px" }}>
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    backgroundColor: "#1e1e1e",
                    padding: "16px",
                    borderRadius: "12px",
                    border: "1px solid #2a2a2a",
                    marginBottom: "12px",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: "500", fontSize: "14px" }}>
                      {item.name}
                    </p>
                    <p style={{ fontSize: "14px", color: "#a1a1aa" }}>
                      ${item.price}
                    </p>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, item.quantity - 1)
                      }
                      style={{
                        width: "32px",
                        height: "32px",
                        backgroundColor: "#2a2a2a",
                        border: "none",
                        color: "white",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      -
                    </button>
                    <span style={{ width: "32px", textAlign: "center" }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, item.quantity + 1)
                      }
                      style={{
                        width: "32px",
                        height: "32px",
                        backgroundColor: "#2a2a2a",
                        border: "none",
                        color: "white",
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#a1a1aa",
                      cursor: "pointer",
                      fontSize: "18px",
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div style={{ borderTop: "1px solid #2a2a2a", paddingTop: "24px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "20px",
                  fontWeight: "bold",
                  marginBottom: "24px",
                }}
              >
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button
                onClick={() => alert("Checkout coming soon!")}
                style={{
                  width: "100%",
                  padding: "14px",
                  backgroundColor: "#f97316",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "16px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
