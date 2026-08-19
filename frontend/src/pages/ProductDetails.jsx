import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import API from '../services/api';

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await API.get(`/products/${id}`);
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Product not found.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl shadow p-6">
          <div className="h-96 mb-6 overflow-hidden rounded-3xl bg-gray-100 flex items-center justify-center">
            {product.images?.[0] ? (
              <img src={product.images[0]} alt={product.name} className="object-cover w-full h-full" />
            ) : (
              <span className="text-gray-400">No image available</span>
            )}
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>
            <p className="text-gray-600">{product.description || product.category || 'No description available.'}</p>
            <div className="flex items-center gap-4 text-gray-700">
              <span className="text-lg">Category: {product.category || 'General'}</span>
              <span className="text-lg">Stock: {product.stock ?? 'N/A'}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow p-6 space-y-6">
          <div>
            <p className="text-sm text-gray-500">Price</p>
            <p className="text-3xl font-bold text-gray-900">${product.price?.toFixed(2)}</p>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Quantity</label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setQuantity((qty) => Math.max(1, qty - 1))}
                className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center"
              >
                -
              </button>
              <span className="w-12 text-center">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((qty) => qty + 1)}
                className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product._id, quantity)}
            disabled={product.stock <= 0}
            className="btn-primary w-full"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
