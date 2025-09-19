// src/pages/Cart.js
import React, { useMemo, useState } from "react";
import { Clock, Minus, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import "./cart.css"; // 👈 optional polish on top of Tailwind

export default function CartPage() {
  // Be defensive: handle missing provider or different API shapes
  const ctx = useCart?.() ?? {};

  // Mutators (normalize to one shape)
  const updateQty =
    ctx.updateQty ??
    ctx.updateQuantity ??
    ((id, qty) => console.warn("updateQty not implemented", id, qty));
  const remove =
    ctx.remove ??
    ((id) => (updateQty ? updateQty(id, 0) : console.warn("remove not implemented", id)));

  // Compute items + totals inside one memo to satisfy ESLint deps
  const computed = useMemo(() => {
    const items = ctx.items ?? ctx.cartItems ?? [];
    const totals = ctx.totals ?? {};

    const fallbackItems = items.reduce((n, i) => n + (i.quantity || 0), 0);
    const fallbackPrice = items.reduce(
      (n, i) => n + (i.price || 0) * (i.quantity || 0),
      0
    );

    const totalItems = ctx.getTotalItems?.() ?? totals.totalItems ?? fallbackItems;
    const subtotal = ctx.getTotalPrice?.() ?? totals.totalPrice ?? fallbackPrice;

    return { items, totalItems, subtotal };
  }, [ctx.items, ctx.cartItems, ctx.totals, ctx.getTotalItems, ctx.getTotalPrice]);

  // Local UI state
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");

  // Order summary numbers
  const deliveryFee = computed.totalItems ? 25 : 0;
  const discount = computed.totalItems ? 10 : 0;
  const taxes = Math.round((computed.subtotal || 0) * 0.05);
  const grandTotal = (computed.subtotal || 0) + deliveryFee - discount + taxes;

  // Empty state
  if (!computed.items.length) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="text-7xl mb-4">🛒</div>
        <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
        <p className="text-gray-600">Add some delicious Mumbai street food!</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-6">
        Cart <span className="text-gray-500">({computed.totalItems} items)</span>
      </h1>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Address + Items */}
        <div className="lg:col-span-2 space-y-4">
          {/* Delivery Address */}
          <div className="p-4 bg-gray-50 rounded-lg card-soft">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Delivery Address
            </label>
            <input
              type="text"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="Enter your delivery address..."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Cart Items */}
          {computed.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 card-soft"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div>
                  <h3 className="font-medium text-lg">{item.name}</h3>
                  <p className="text-orange-600 font-bold">₹{item.price} each</p>
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <Clock size={14} />
                    <span>{item.prepTime}</span>
                    {item.spiceLevel && <span className="ml-2">🌶️ {item.spiceLevel}</span>}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 bg-gray-100 rounded-lg">
                  <button
                    onClick={() => updateQty(item.id, Math.max(0, (item.quantity || 0) - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-gray-200 rounded-l-lg transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-medium">{item.quantity}</span>
                  <button
                    onClick={() => updateQty(item.id, (item.quantity || 0) + 1)}
                    className="w-10 h-10 bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 rounded-r-lg transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <div className="text-right min-w-20">
                  <div className="font-bold text-lg">
                    ₹{(item.price || 0) * (item.quantity || 0)}
                  </div>
                  <button
                    onClick={() => remove(item.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Summary */}
        <div className="bg-gray-50 p-6 rounded-lg h-fit card-soft">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h3>

          <div className="space-y-2 mb-4 text-sm">
            <div className="flex justify-between">
              <span>Items ({computed.totalItems})</span>
              <span>₹{computed.subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>-₹{discount}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes & Fees</span>
              <span>₹{taxes}</span>
            </div>
            <hr className="my-2" />
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Payment Method
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-100">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mr-3"
                />
                <span>Cash on Delivery</span>
              </label>
              <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-100">
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  checked={paymentMethod === "online"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="mr-3"
                />
                <span>Pay Online</span>
              </label>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
            <Clock size={16} />
            <span>Estimated delivery: 25-30 minutes</span>
          </div>

          <button
            disabled={!deliveryAddress.trim()}
            className={`w-full py-3 rounded-lg font-semibold text-lg transition-all ${
              deliveryAddress.trim()
                ? "bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
            onClick={() => {
              if (!deliveryAddress.trim()) return;
              const order = ctx.placeOrder?.({
                address: deliveryAddress.trim(),
                paymentMethod,
              });
              if (order) {
                alert(`Order #${order.id} placed! Est. delivery ${order.estimatedDelivery}`);
              } else {
                alert("Order placed!");
              }
            }}
          >
            {deliveryAddress.trim() ? "🚚 Place Order" : "Please add delivery address"}
          </button>
        </div>
      </div>
    </div>
  );
}
