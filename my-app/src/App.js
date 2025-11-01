import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, Filter, X, MapPin, TrendingUp, Heart, Eye, Star, Package, Truck, Shield, User, Mail, Phone, Minus, Plus, Trash2, CreditCard, ArrowLeft } from 'lucide-react';

// ProductCard Component with enhanced styling
const ProductCard = ({ product, onAddToCart, onToggleWishlist, isWishlisted }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative h-72 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.title}
          className={`w-full h-full object-cover transition-all duration-700 ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-110'} ${isHovered ? 'scale-110' : 'scale-100'}`}
          onLoad={() => setImageLoaded(true)}
        />
        <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
        
        {product.discount && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg animate-pulse">
            {product.discount}% OFF
          </div>
        )}
        
        {product.isNew && (
          <div className="absolute top-3 right-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
            NEW
          </div>
        )}

        <button
          onClick={() => onToggleWishlist(product.id)}
          className={`absolute top-3 right-3 ${product.discount ? 'top-14' : ''} p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-700 hover:bg-red-500 hover:text-white'}`}
        >
          <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        <div className={`absolute bottom-0 left-0 right-0 p-4 transform transition-all duration-300 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
          <button 
            onClick={() => onAddToCart(product)}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold shadow-lg flex items-center justify-center gap-2"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-800 line-clamp-1 flex-1">{product.title}</h3>
          <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg ml-2">
            <Star size={14} fill="#FCD34D" className="text-yellow-400" />
            <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">{product.description}</p>
        
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">₹{product.originalPrice}</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Truck size={16} />
            <span>Free Delivery</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Cart Modal Component
const CartModal = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 5000 ? 0 : 99;
  const total = subtotal + shipping;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingCart size={28} />
            <div>
              <h2 className="text-2xl font-bold">Shopping Cart</h2>
              <p className="text-blue-100 text-sm">{cartItems.length} items in your cart</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[50vh]">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
              <p className="text-xl text-gray-600 font-semibold mb-2">Your cart is empty</p>
              <p className="text-gray-500 mb-6">Add some products to get started!</p>
              <button
                onClick={onClose}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map(item => (
                <div key={item.id} className="flex gap-4 bg-gray-50 p-4 rounded-xl">
                  <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded-lg" />
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-1">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-blue-600">₹{item.price}</span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-1 bg-gray-200 hover:bg-gray-300 rounded transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="font-semibold w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-1 bg-gray-200 hover:bg-gray-300 rounded transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors ml-2"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-gray-200 p-6 bg-gray-50">
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
              </div>
              {shipping === 0 && (
                <p className="text-sm text-green-600 flex items-center gap-1">
                  <Truck size={14} />
                  Free shipping applied!
                </p>
              )}
              {subtotal < 5000 && subtotal > 0 && (
                <p className="text-sm text-gray-500">
                  Add ₹{(5000 - subtotal).toFixed(2)} more for free shipping
                </p>
              )}
              <div className="flex justify-between text-lg font-bold text-gray-800 pt-2 border-t border-gray-300">
                <span>Total</span>
                <span className="text-blue-600">₹{total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={onCheckout}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-bold text-lg shadow-lg flex items-center justify-center gap-2"
            >
              <CreditCard size={20} />
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Checkout Modal Component
const CheckoutModal = ({ isOpen, onClose, cartItems, onPlaceOrder }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod'
  });

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 5000 ? 0 : 99;
  const total = subtotal + shipping;

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full my-8">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-3">
            <CreditCard size={28} />
            <div>
              <h2 className="text-2xl font-bold">Checkout</h2>
              <p className="text-blue-100 text-sm">Complete your purchase</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-lg transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column - Form */}
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <User size={20} className="text-blue-600" />
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="email"
                    placeholder="Email Address *"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <MapPin size={20} className="text-blue-600" />
                  Delivery Address
                </h3>
                <div className="space-y-4">
                  <textarea
                    placeholder="Street Address *"
                    required
                    rows="2"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="City *"
                      required
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="text"
                      placeholder="State *"
                      required
                      value={formData.state}
                      onChange={(e) => setFormData({...formData, state: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Pincode *"
                    required
                    value={formData.pincode}
                    onChange={(e) => setFormData({...formData, pincode: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <CreditCard size={20} className="text-blue-600" />
                  Payment Method
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                      className="mr-3 w-5 h-5"
                    />
                    <Package size={20} className="mr-2 text-gray-600" />
                    <span className="font-semibold text-gray-700">Cash on Delivery</span>
                  </label>
                  <label className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition-colors">
                    <input
                      type="radio"
                      name="payment"
                      value="online"
                      checked={formData.paymentMethod === 'online'}
                      onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                      className="mr-3 w-5 h-5"
                    />
                    <CreditCard size={20} className="mr-2 text-gray-600" />
                    <span className="font-semibold text-gray-700">Online Payment (UPI/Card)</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Column - Order Summary */}
            <div>
              <div className="bg-gray-50 rounded-xl p-6 sticky top-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h3>
                <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                  {cartItems.map(item => (
                    <div key={item.id} className="flex gap-3">
                      <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-lg" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-gray-800 line-clamp-1">{item.title}</p>
                        <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                        <p className="text-sm font-bold text-blue-600">₹{item.price * item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 pt-4 border-t border-gray-300">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t border-gray-300">
                    <span>Total</span>
                    <span className="text-blue-600">₹{total.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full mt-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-300 font-bold text-lg shadow-lg"
                >
                  Place Order
                </button>
                <p className="text-xs text-gray-500 text-center mt-4">
                  By placing your order, you agree to our terms and conditions
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

// Order Success Modal
const OrderSuccessModal = ({ isOpen, onClose, orderDetails }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center">
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Order Placed!</h2>
        <p className="text-gray-600 mb-6">Thank you for your purchase. Your order has been successfully placed.</p>
        
        <div className="bg-gray-50 rounded-xl p-4 mb-6 text-left">
          <p className="text-sm text-gray-600 mb-1">Order ID</p>
          <p className="font-bold text-gray-800 text-lg">{orderDetails.orderId}</p>
          <p className="text-sm text-gray-600 mt-3 mb-1">Total Amount</p>
          <p className="font-bold text-blue-600 text-xl">₹{orderDetails.total}</p>
          <p className="text-sm text-gray-600 mt-3 mb-1">Payment Method</p>
          <p className="font-semibold text-gray-800">{orderDetails.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</p>
        </div>

        <div className="space-y-3">
          <button
            onClick={onClose}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

// Filters Component
const Filters = ({ filters, onFilterChange, onClearFilters }) => {
  const categories = ['All', 'Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books'];
  const priceRanges = [
    { label: 'All Prices', min: 0, max: Infinity },
    { label: 'Under ₹2000', min: 0, max: 2000 },
    { label: '₹2000 - ₹5000', min: 2000, max: 5000 },
    { label: '₹5000 - ₹10000', min: 5000, max: 10000 },
    { label: 'Over ₹10000', min: 10000, max: Infinity }
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <Filter className="text-blue-600" size={22} />
          Filters
        </h2>
        <button 
          onClick={onClearFilters}
          className="text-sm text-blue-600 hover:text-blue-800 font-semibold hover:underline"
        >
          Clear All
        </button>
      </div>

      <div className="mb-6">
        <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <Package size={18} className="text-blue-600" />
          Category
        </h3>
        <div className="space-y-2">
          {categories.map(category => (
            <label key={category} className="flex items-center p-2 rounded-lg hover:bg-blue-50 cursor-pointer transition-colors">
              <input
                type="radio"
                name="category"
                value={category}
                checked={filters.category === category}
                onChange={(e) => onFilterChange('category', e.target.value)}
                className="mr-3 w-4 h-4 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700 font-medium">{category}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6 pt-6 border-t border-gray-100">
        <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <TrendingUp size={18} className="text-blue-600" />
          Price Range
        </h3>
        <div className="space-y-2">
          {priceRanges.map((range, index) => (
            <label key={index} className="flex items-center p-2 rounded-lg hover:bg-blue-50 cursor-pointer transition-colors">
              <input
                type="radio"
                name="priceRange"
                value={range.label}
                checked={filters.priceRange === range.label}
                onChange={() => onFilterChange('priceRange', range.label, range.min, range.max)}
                className="mr-3 w-4 h-4 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-gray-700 font-medium">{range.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="pt-6 border-t border-gray-100">
        <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <Star size={18} className="text-yellow-500" />
          Rating
        </h3>
        <div className="space-y-2">
          {[4, 3, 2, 1].map(rating => (
            <label key={rating} className="flex items-center p-2 rounded-lg hover:bg-blue-50 cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={filters.minRating === rating}
                onChange={() => onFilterChange('minRating', rating)}
                className="mr-3 w-4 h-4 text-blue-600 focus:ring-blue-500 rounded"
              />
              <div className="flex items-center gap-1">
                {[...Array(rating)].map((_, i) => (
                  <Star key={i} size={14} fill="#FCD34D" className="text-yellow-400" />
                ))}
                <span className="text-gray-700 font-medium ml-1">& Up</span>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

// Header Component
const Header = ({ searchQuery, onSearchChange, cartCount, onCartClick }) => {
  return (
    <header className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold text-white mb-1 tracking-tight">TrendMart</h1>
            <p className="text-blue-100 text-sm">Your Premium Shopping Destination</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-all duration-300">
              <Heart size={20} />
              <span className="font-semibold">Wishlist</span>
            </button>
            <button 
              onClick={onCartClick}
              className="flex items-center gap-2 bg-white text-blue-600 px-5 py-2.5 rounded-lg hover:bg-blue-50 transition-all duration-300 shadow-lg relative"
            >
              <ShoppingCart size={20} />
              <span className="font-bold">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shadow-lg">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search for products, brands, and more..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-12 pr-4 py-4 border-0 rounded-xl focus:outline-none focus:ring-4 focus:ring-white/50 text-gray-700 shadow-xl"
          />
        </div>
      </div>
      
      <div className="bg-white/10 backdrop-blur-sm border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-center gap-8 text-white text-sm">
            <div className="flex items-center gap-2">
              <Shield size={16} />
              <span>100% Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck size={16} />
              <span>Free Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <Package size={16} />
              <span>Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">TrendMart</h3>
            <p className="text-gray-400 leading-relaxed">Your trusted destination for quality products at the best prices. Shop with confidence!</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Customer Service</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Shipping Info</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Track Order</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Get in Touch</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2">
                <MapPin size={16} className="text-blue-400" />
                <span>Uppal X road, Telangana</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="text-blue-400" />
                <span>+91 1234567890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} className="text-blue-400" />
                <span>mr.anil@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">&copy; 2025 TrendMart. All rights reserved.</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-400">Developed by</span>
              <span className="font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Mr.Anil Kumar</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
const App = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [filters, setFilters] = useState({
    category: 'All',
    priceRange: 'All Prices',
    minPrice: 0,
    maxPrice: Infinity,
    minRating: 0
  });

  const mockProducts = [
    {
      id: 1,
      title: 'Premium Wireless Headphones',
      description: 'Active noise cancellation, 30-hour battery, premium sound quality',
      price: 6499,
      originalPrice: 8999,
      discount: 28,
      rating: 4.5,
      category: 'Electronics',
      isNew: true,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
    },
    {
      id: 2,
      title: 'Organic Cotton T-Shirt',
      description: '100% premium organic cotton, comfortable fit, multiple colors',
      price: 1999,
      rating: 4.2,
      category: 'Clothing',
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop'
    },
    {
      id: 3,
      title: 'Smart Watch Pro',
      description: 'AMOLED display, health tracking, GPS, waterproof design',
      price: 15999,
      originalPrice: 19999,
      discount: 20,
      rating: 4.7,
      category: 'Electronics',
      isNew: true,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop'
    },
    {
      id: 4,
      title: 'Premium Yoga Mat',
      description: 'Eco-friendly, non-slip surface, 6mm thickness with carry strap',
      price: 2799,
      rating: 4.4,
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop'
    },
    {
      id: 5,
      title: 'Smart Coffee Maker',
      description: 'Programmable brewing, thermal carafe, auto-shutoff feature',
      price: 7299,
      rating: 4.3,
      category: 'Home & Garden',
      image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop'
    },
    {
      id: 6,
      title: 'Professional Running Shoes',
      description: 'Advanced cushioning, breathable mesh, superior grip technology',
      price: 9599,
      originalPrice: 11999,
      discount: 20,
      rating: 4.6,
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop'
    },
    {
      id: 7,
      title: 'LED Smart Desk Lamp',
      description: 'Adjustable brightness, color temperature control, USB charging port',
      price: 3699,
      rating: 4.1,
      category: 'Home & Garden',
      image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop'
    },
    {
      id: 8,
      title: 'Bestseller Fiction Novel',
      description: 'Award-winning contemporary fiction by internationally acclaimed author',
      price: 1199,
      rating: 4.8,
      category: 'Books',
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=500&fit=crop'
    },
    {
      id: 9,
      title: 'Portable Bluetooth Speaker',
      description: '360° sound, waterproof IPX7, 12-hour battery, deep bass',
      price: 4799,
      rating: 4.4,
      category: 'Electronics',
      isNew: true,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop'
    },
    {
      id: 10,
      title: 'Designer Backpack',
      description: 'Water-resistant, laptop compartment, ergonomic design',
      price: 3299,
      originalPrice: 4499,
      discount: 27,
      rating: 4.5,
      category: 'Clothing',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop'
    },
    {
      id: 11,
      title: 'Stainless Steel Water Bottle',
      description: 'Vacuum insulated, keeps cold 24hrs, leak-proof lid',
      price: 1499,
      rating: 4.3,
      category: 'Sports',
      image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop'
    },
    {
      id: 12,
      title: 'Decorative Plant Pot Set',
      description: 'Ceramic pots with drainage, modern design, set of 3',
      price: 2199,
      rating: 4.2,
      category: 'Home & Garden',
      image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&h=500&fit=crop'
    }
  ];

  useEffect(() => {
    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  useEffect(() => {
    filterProducts();
  }, [searchQuery, filters, products]);

  const filterProducts = () => {
    let filtered = [...products];

    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filters.category !== 'All') {
      filtered = filtered.filter(product => product.category === filters.category);
    }

    filtered = filtered.filter(product =>
      product.price >= filters.minPrice && product.price <= filters.maxPrice
    );

    if (filters.minRating > 0) {
      filtered = filtered.filter(product => product.rating >= filters.minRating);
    }

    setFilteredProducts(filtered);
  };

  const handleFilterChange = (filterType, value, min, max) => {
    if (filterType === 'priceRange') {
      setFilters(prev => ({
        ...prev,
        priceRange: value,
        minPrice: min,
        maxPrice: max
      }));
    } else if (filterType === 'minRating') {
      setFilters(prev => ({
        ...prev,
        minRating: prev.minRating === value ? 0 : value
      }));
    } else {
      setFilters(prev => ({
        ...prev,
        [filterType]: value
      }));
    }
  };

  const handleClearFilters = () => {
    setFilters({
      category: 'All',
      priceRange: 'All Prices',
      minPrice: 0,
      maxPrice: Infinity,
      minRating: 0
    });
    setSearchQuery('');
  };

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });

    const notification = document.createElement('div');
    notification.className = 'fixed top-24 right-4 bg-green-500 text-white px-6 py-4 rounded-lg shadow-2xl z-50 animate-bounce';
    notification.innerHTML = `
      <div class="flex items-center gap-3">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
        </svg>
        <span class="font-semibold">${product.title} added to cart!</span>
      </div>
    `;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const handleToggleWishlist = (productId) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handlePlaceOrder = (formData) => {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 5000 ? 0 : 99;
    const total = subtotal + shipping;
    
    const orderId = 'ORD' + Date.now().toString().slice(-8);
    
    setOrderDetails({
      orderId,
      total: total.toFixed(2),
      paymentMethod: formData.paymentMethod,
      customerInfo: formData
    });
    
    setIsCheckoutOpen(false);
    setIsOrderSuccessOpen(true);
    setCartItems([]);
  };

  const handleCloseOrderSuccess = () => {
    setIsOrderSuccessOpen(false);
    setOrderDetails(null);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <Filters
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
            />
          </aside>

          <section className="lg:col-span-3">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-1">
                  {filteredProducts.length} Products Found
                </h2>
                <p className="text-gray-600">Discover amazing deals on quality products</p>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-xl shadow-lg">
                <div className="text-6xl mb-4">🔍</div>
                <p className="text-2xl text-gray-700 font-semibold mb-2">No products found</p>
                <p className="text-gray-500 mb-6">Try adjusting your filters or search terms</p>
                <button
                  onClick={handleClearFilters}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 font-semibold shadow-lg transition-all duration-300"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onToggleWishlist={handleToggleWishlist}
                    isWishlisted={wishlist.includes(product.id)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onPlaceOrder={handlePlaceOrder}
      />

      <OrderSuccessModal
        isOpen={isOrderSuccessOpen}
        onClose={handleCloseOrderSuccess}
        orderDetails={orderDetails}
      />

      <Footer />
    </div>
  );
};

export default App;