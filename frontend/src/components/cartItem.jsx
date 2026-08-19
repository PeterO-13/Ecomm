import { Minus, Plus, Trash } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity } = item;

  const handleQuantityChange = async (newQuantity) => {
    if (newQuantity < 1) return;
    await updateQuantity(product._id, newQuantity);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4 border-b border-gray-200">
      <div className="w-full lg:w-40 h-40 bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-gray-400">No image</span>
        )}
      </div>
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">{product.name}</h3>
          <p className="text-gray-600 mt-2">{product.description || product.category}</p>
          <p className="text-lg font-bold text-gray-900 mt-4">${product.price.toFixed(2)}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
          <div className="flex items-center gap-2 rounded-lg border border-gray-200 overflow-hidden">
            <button
              type="button"
              className="px-3 py-2 bg-gray-100 text-gray-600 hover:bg-gray-200"
              onClick={() => handleQuantityChange(quantity - 1)}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="px-4 py-2 text-gray-800">{quantity}</span>
            <button
              type="button"
              className="px-3 py-2 bg-gray-100 text-gray-600 hover:bg-gray-200"
              onClick={() => handleQuantityChange(quantity + 1)}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => removeFromCart(product._id)}
            className="inline-flex items-center gap-2 text-red-600 hover:text-red-800"
          >
            <Trash className="h-4 w-4" /> Remove
          </button>
        </div>
      </div>
    </div>
  );
}
