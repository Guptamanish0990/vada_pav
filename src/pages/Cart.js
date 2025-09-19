import React, { useMemo, useState } from "react";
import { Clock } from "lucide-react";
import { useCart } from "../context/CartContext";
import "./cart.css";

export default function CartPage() {
  // Grab everything from context once
  const ctx = useCart?.() ?? {};

  // Destructure the pieces we actually use
  const {
    items,
    cartItems,
    totals,
    getTotalItems,
    getTotalPrice,
    updateQty: ctxUpdateQty,
    updateQuantity,
    remove: ctxRemove,
    placeOrder,
  } = ctx;

  // --- Action helpers ---
  const updateQty =
    ctxUpdateQty ??
    updateQuantity ??
    ((id, qty) => console.warn("updateQty not implemented", id, qty));

  const remove =
    ctxRemove ??
    ((id) =>
      updateQty
        ? updateQty(id, 0)
        : console.warn("remove not implemented", id));

  // --- Memoised computed values ---
  const computed = useMemo(() => {
    const list = items ?? cartItems ?? [];
    const t = totals ?? {};

    const fallbackItems = list.reduce((n, i) => n + (i.quantity || 0), 0);
    const fallbackPrice = list.reduce(
      (n, i) => n + (i.price || 0) * (i.quantity || 0),
      0
    );

    return {
      items: list,
      totalItems: getTotalItems?.() ?? t.totalItems ?? fallbackItems,
      subtotal: getTotalPrice?.() ?? t.totalPrice ?? fallbackPrice,
    };
  }, [items, cartItems, totals, getTotalItems, getTotalPrice]);

  // --- Local state ---
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");

  // --- Derived totals ---
  const deliveryFee = computed.totalItems ? 25 : 0;
  const discount = computed.totalItems ? 10 : 0;
  const taxes = Math.round((computed.subtotal || 0) * 0.05);
  const grandTotal = (computed.subtotal || 0) + deliveryFee - discount + taxes;

  // --- Empty cart UI ---
  if (!computed.items.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="text-7xl mb-4">🛒</div>
        <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
        <p className="text-gray-600">Add some delicious Mumbai street food!</p>
      </div>
    );
  }

  // --- Render cart ---
  return (
    <div className="cart-page">
      <h1 className="cart-title">
        Cart <small>({computed.totalItems} items)</small>
      </h1>

      <div className="cart-grid">
        {/* Left: Address + Items */}
        <div className="space-y-4">
          <div className="cart-address">
            <label className="cart-label">Delivery Address</label>
            <input
              className="cart-input"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="Enter your delivery address..."
            />
          </div>

          {computed.items.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item__left">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-thumb"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://via.placeholder.com/300x200/f97316/ffffff?text=" +
                      encodeURIComponent(item.name || "Food");
                  }}
                />
                <div>
                  <div className="cart-item__name">{item.name}</div>
                  <div className="cart-item__price">₹{item.price} each</div>
                  <div className="cart-meta">
                    <Clock size={14} />
                    <span>{item.prepTime}</span>
                    {item.spiceLevel && <span>🌶️ {item.spiceLevel}</span>}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div className="qty">
                  <button
                    className="qty__btn"
                    onClick={() =>
                      updateQty(item.id, Math.max(0, (item.quantity || 0) - 1))
                    }
                  >
                    −
                  </button>
                  <span className="qty__val">{item.quantity}</span>
                  <button
                    className="qty__btn qty__btn--inc"
                    onClick={() =>
                      updateQty(item.id, (item.quantity || 0) + 1)
                    }
                  >
                    +
                  </button>
                </div>

                <div className="cart-line">
                  <div className="line-total">
                    ₹{(item.price || 0) * (item.quantity || 0)}
                  </div>
                  <button
                    className="cart-remove"
                    onClick={() => remove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Summary */}
        <div className="summary">
          <h3>Order Summary</h3>

          <div className="summary-row">
            <span>Items ({computed.totalItems})</span>
            <span>₹{computed.subtotal}</span>
          </div>
          <div className="summary-row summary-row--muted">
            <span>Delivery Fee</span>
            <span>₹{deliveryFee}</span>
          </div>
          <div className="summary-row summary-row--discount">
            <span>Discount</span>
            <span>-₹{discount}</span>
          </div>
          <div className="summary-row summary-row--muted">
            <span>Taxes & Fees</span>
            <span>₹{taxes}</span>
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>₹{grandTotal}</span>
          </div>

          <div className="cart-meta" style={{ marginTop: ".75rem" }}>
            <Clock size={16} />
            <span>Estimated delivery: 25–30 minutes</span>
          </div>

          <div style={{ marginTop: "1rem" }}>
            <label className="cart-label">Payment Method</label>
            <div className="pay-grid">
              <label className="pay-opt">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Cash on Delivery
              </label>
              <label className="pay-opt">
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Pay Online
              </label>
            </div>
          </div>

          <button
            className="place-order"
            disabled={!deliveryAddress.trim()}
            onClick={() => {
              if (!deliveryAddress.trim()) return;
              const order = placeOrder?.({
                address: deliveryAddress.trim(),
                paymentMethod,
              });
              if (order) {
                alert(
                  `Order #${order.id} placed! Est. delivery ${order.estimatedDelivery}`
                );
              } else {
                alert("Order placed!");
              }
            }}
          >
            {deliveryAddress.trim()
              ? "🚚 Place Order"
              : "Please add delivery address"}
          </button>
        </div>
      </div>
    </div>
  );
}
