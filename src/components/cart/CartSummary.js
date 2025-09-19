// ===================== components/cart/CartSummary.js =====================
import React, { useMemo, useState } from 'react';
import { Clock, CreditCard, Package } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { currency } from '../../utils/helpers';

export default function CartSummary({
  deliveryAddress,                 // optional controlled value
  onChangeAddress,                 // optional controlled setter
  paymentMethod,                   // optional controlled value
  onChangePayment,                 // optional controlled setter
}) {
  const { totals = {}, placeOrder } = useCart(); // totals: { totalItems, totalPrice }
  const [uncontrolledAddress, setUncontrolledAddress] = useState('');
  const [uncontrolledPayment, setUncontrolledPayment] = useState('cod');

  // Choose controlled vs uncontrolled
  const address = deliveryAddress ?? uncontrolledAddress;
  const setAddress = onChangeAddress ?? setUncontrolledAddress;
  const payment = paymentMethod ?? uncontrolledPayment;
  const setPayment = onChangePayment ?? setUncontrolledPayment;

  const summary = useMemo(() => {
    const subtotal = totals.totalPrice || 0;
    const items = totals.totalItems || 0;
    const delivery = items ? 25 : 0;
    const discount = items ? 10 : 0;
    const taxes = Math.round(subtotal * 0.05);
    const total = subtotal + delivery - discount + taxes;
    return { items, subtotal, delivery, discount, taxes, total };
  }, [totals]);

  const onPlace = () => {
    if (!address.trim()) return;
    const order = placeOrder?.({ address, paymentMethod: payment });
    if (order) alert(`Order #${order.id} placed! Est. delivery ${order.estimatedDelivery}`);
  };

  const canPlace = address.trim().length > 4 && summary.items > 0;

  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <h3 className="text-xl font-bold mb-4">Order Summary</h3>

      <div className="space-y-2 mb-4 text-sm">
        <div className="flex justify-between">
          <span>Items ({summary.items})</span>
          <span>{currency(summary.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Delivery Fee</span>
          <span>{currency(summary.delivery)}</span>
        </div>
        <div className="flex justify-between text-green-600">
          <span>Discount</span>
          <span>-{currency(summary.discount)}</span>
        </div>
        <div className="flex justify-between">
          <span>Taxes & Fees</span>
          <span>{currency(summary.taxes)}</span>
        </div>
        <hr className="my-2" />
        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>
          <span>{currency(summary.total)}</span>
        </div>
      </div>

      <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
        <Clock size={16} />
        <span>Estimated delivery: 25-30 minutes</span>
      </div>

      {/* Address */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">Delivery Address</label>
        <input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter your delivery address..."
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      {/* Payment */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <label className="flex items-center p-3 border rounded-lg cursor-pointer">
          <input
            type="radio"
            name="payment"
            value="cod"
            checked={payment === 'cod'}
            onChange={(e) => setPayment(e.target.value)}
            className="mr-3"
          />
          <div className="flex items-center space-x-2">
            <Package className="text-green-600" />
            <span>Cash on Delivery</span>
          </div>
        </label>
        <label className="flex items-center p-3 border rounded-lg cursor-pointer">
          <input
            type="radio"
            name="payment"
            value="online"
            checked={payment === 'online'}
            onChange={(e) => setPayment(e.target.value)}
            className="mr-3"
          />
          <div className="flex items-center space-x-2">
            <CreditCard className="text-blue-600" />
            <span>Pay Online</span>
          </div>
        </label>
      </div>

      <button
        disabled={!canPlace}
        onClick={onPlace}
        className={`w-full py-3 rounded-lg font-semibold text-lg ${
          canPlace
            ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {canPlace ? '🚚 Place Order' : 'Please add delivery address'}
      </button>
    </div>
  );
}
