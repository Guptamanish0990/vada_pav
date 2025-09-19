// ===================== components/cart/CartItem.js =====================
import React from 'react';
import { Clock, Minus, Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { currency } from '../../utils/helpers';

export default function CartItem({ item }) {
  const { updateQty, remove } = useCart();

  return (
    <div className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
      <div className="flex items-center space-x-4">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-16 h-16 object-cover rounded-lg"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/64x64?text=Food';
          }}
        />
        <div>
          <h3 className="font-medium text-lg">{item.name}</h3>
          <p className="text-orange-600 font-bold">{currency(item.price)} each</p>
          <div className="flex items-center space-x-1 text-sm text-gray-600">
            <Clock size={14} />
            <span>{item.prepTime || '5-10 mins'}</span>
            {item.spiceLevel && <span className="ml-2">🌶️ {item.spiceLevel}</span>}
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2 bg-gray-100 rounded-lg">
          <button
            onClick={() => updateQty(item.id, Math.max(0, (item.quantity || 1) - 1))}
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-200 rounded-l-lg transition-colors"
          >
            <Minus size={16} />
          </button>
          <span className="w-12 text-center font-medium">{item.quantity || 1}</span>
          <button
            onClick={() => updateQty(item.id, (item.quantity || 1) + 1)}
            className="w-10 h-10 bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 rounded-r-lg transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>

        <div className="text-right min-w-20">
          <div className="font-bold text-lg">
            {currency((item.price || 0) * (item.quantity || 1))}
          </div>
          <button
            onClick={() => remove(item.id)}
            className="text-red-600 hover:text-red-800 text-sm transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}