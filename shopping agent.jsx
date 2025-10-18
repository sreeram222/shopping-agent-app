import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, MapPin, Star, TrendingUp, Package, CreditCard, User, Sparkles, Filter, ArrowRight, Shield, Zap, Award, Truck } from 'lucide-react';

const ShoppingAssistant = () => {
  const [step, setStep] = useState('preferences');
  const [userPreferences, setUserPreferences] = useState({
    budget: 'medium',
    priorities: [],
    brands: [],
    categories: []
  });
  const [location, setLocation] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [aiInsights, setAiInsights] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20,
        y: (e.clientY / window.innerHeight) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const mockProducts = [
    { id: 1, name: 'Wireless Headphones Pro', price: 79.99, rating: 4.5, reviews: 1240, store: 'Amazon', delivery: '2 days', brand: 'Sony', match: 95, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop' },
    { id: 2, name: 'Bluetooth Earbuds Elite', price: 59.99, rating: 4.7, reviews: 890, store: 'Walmart', delivery: '1 day', brand: 'Samsung', match: 92, image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200&h=200&fit=crop' },
    { id: 3, name: 'Premium Headset X200', price: 129.99, rating: 4.8, reviews: 2100, store: 'Best Buy', delivery: '3 days', brand: 'Bose', match: 88, image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=200&h=200&fit=crop' },
    { id: 4, name: 'Budget Earphones Max', price: 29.99, rating: 4.2, reviews: 560, store: 'Target', delivery: '2 days', brand: 'JBL', match: 85, image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=200&h=200&fit=crop' },
    { id: 5, name: 'Studio Headphones Pro', price: 149.99, rating: 4.9, reviews: 3200, store: 'Amazon', delivery: '1 day', brand: 'Sony', match: 90, image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=200&h=200&fit=crop' }
  ];

  const priorities = [
    { id: 'price', label: 'Best Price', icon: TrendingUp, desc: 'Get lowest prices' },
    { id: 'quality', label: 'High Quality', icon: Star, desc: 'Top-rated products' },
    { id: 'speed', label: 'Fast Delivery', icon: Package, desc: 'Quick shipping' },
    { id: 'brand', label: 'Trusted Brands', icon: Sparkles, desc: 'Premium brands' }
  ];

  const handlePreferenceToggle = (type, value) => {
    setUserPreferences(prev => ({
      ...prev,
      [type]: prev[type].includes(value)
        ? prev[type].filter(item => item !== value)
        : [...prev[type], value]
    }));
  };

  const analyzePreferences = () => {
    const insights = [];
    if (userPreferences.priorities.includes('price')) {
      insights.push('Prioritizing cost-effective options');
    }
    if (userPreferences.priorities.includes('quality')) {
      insights.push('Focusing on highly-rated products');
    }
    if (userPreferences.priorities.includes('speed')) {
      insights.push('Filtering for fastest delivery');
    }
    return insights.join(' • ');
  };

  const searchProducts = () => {
    setIsSearching(true);
    setAiInsights(analyzePreferences());
    
    setTimeout(() => {
      let filtered = [...mockProducts];
      
      if (userPreferences.priorities.includes('price')) {
        filtered.sort((a, b) => a.price - b.price);
      } else if (userPreferences.priorities.includes('quality')) {
        filtered.sort((a, b) => b.rating - a.rating);
      } else if (userPreferences.priorities.includes('speed')) {
        filtered.sort((a, b) => {
          const daysA = parseInt(a.delivery);
          const daysB = parseInt(b.delivery);
          return daysA - daysB;
        });
      }
      
      setProducts(filtered);
      setIsSearching(false);
      setStep('results');
    }, 1500);
  };

  const addToCart = (product) => {
    if (!cart.find(item => item.id === product.id)) {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const getTotalPrice = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  };

  const proceedToCheckout = () => {
    setStep('payment');
  };

  const completePayment = () => {
    alert('Payment processed successfully! Your order is confirmed.');
    setCart([]);
    setStep('preferences');
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800"></div>
        
        {/* Animated mesh gradient overlay */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${50 + mousePosition.x}% ${50 + mousePosition.y}%, rgba(99, 102, 241, 0.8) 0%, transparent 50%),
                        radial-gradient(circle at ${30 - mousePosition.x}% ${70 - mousePosition.y}%, rgba(168, 85, 247, 0.6) 0%, transparent 50%),
                        radial-gradient(circle at ${70 + mousePosition.y}% ${30 + mousePosition.x}%, rgba(236, 72, 153, 0.6) 0%, transparent 50%)`,
            transition: 'background 0.3s ease'
          }}
        ></div>

        {/* Floating orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        
        {/* Grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-2xl">
          <div className="max-w-7xl mx-auto px-4 py-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-xl blur opacity-75"></div>
                  <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-xl shadow-lg">
                    <Sparkles className="text-white" size={28} />
                  </div>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white drop-shadow-lg">
                    AI Shopping Assistant
                  </h1>
                  <p className="text-sm text-blue-100 font-medium">Smart shopping powered by AI</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="hidden md:flex items-center gap-6 text-white/90 text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <Shield size={18} />
                    <span>Secure</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap size={18} />
                    <span>Fast</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award size={18} />
                    <span>Trusted</span>
                  </div>
                </div>
                <div className="relative cursor-pointer group">
                  <ShoppingCart className="text-white" size={26} />
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-gradient-to-r from-pink-500 to-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center shadow-lg animate-pulse">
                      {cart.length}
                    </span>
                  )}
                </div>
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:shadow-xl transition-all">
                  <User className="text-white" size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-10">
          {/* Progress Steps */}
          <div className="mb-10 flex items-center justify-center gap-4">
            <div className={`flex items-center gap-3 transition-all ${step === 'preferences' ? 'scale-110' : 'scale-100'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-lg transition-all ${
                step === 'preferences' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-blue-500/50' 
                  : 'bg-white/20 backdrop-blur-md text-white/60'
              }`}>1</div>
              <span className={`hidden sm:inline font-semibold ${step === 'preferences' ? 'text-white' : 'text-white/60'}`}>Preferences</span>
            </div>
            <ArrowRight className="text-white/40" size={24} />
            <div className={`flex items-center gap-3 transition-all ${step === 'results' ? 'scale-110' : 'scale-100'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-lg transition-all ${
                step === 'results' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-blue-500/50' 
                  : 'bg-white/20 backdrop-blur-md text-white/60'
              }`}>2</div>
              <span className={`hidden sm:inline font-semibold ${step === 'results' ? 'text-white' : 'text-white/60'}`}>Results</span>
            </div>
            <ArrowRight className="text-white/40" size={24} />
            <div className={`flex items-center gap-3 transition-all ${step === 'payment' ? 'scale-110' : 'scale-100'}`}>
              <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold shadow-lg transition-all ${
                step === 'payment' 
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-blue-500/50' 
                  : 'bg-white/20 backdrop-blur-md text-white/60'
              }`}>3</div>
              <span className={`hidden sm:inline font-semibold ${step === 'payment' ? 'text-white' : 'text-white/60'}`}>Payment</span>
            </div>
          </div>

          {/* Preferences Step */}
          {step === 'preferences' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="backdrop-blur-xl bg-white/95 rounded-3xl shadow-2xl p-8 border border-white/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
                    <Sparkles className="text-white" size={24} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      Tell us your preferences
                    </h2>
                    <p className="text-gray-600">Our AI will learn from your choices to find the best deals</p>
                  </div>
                </div>
                
                {/* Search Query */}
                <div className="mb-6">
                  <label className="block text-sm font-bold mb-3 text-gray-700">What are you looking for?</label>
                  <div className="relative group">
                    <Search className="absolute left-4 top-4 text-gray-400 group-focus-within:text-blue-600 transition-colors" size={22} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="e.g., wireless headphones, laptop, running shoes..."
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all text-lg shadow-sm"
                    />
                  </div>
                </div>

                {/* Delivery Location */}
                <div className="mb-8">
                  <label className="block text-sm font-bold mb-3 text-gray-700">Delivery Location</label>
                  <div className="relative group">
                    <MapPin className="absolute left-4 top-4 text-gray-400 group-focus-within:text-purple-600 transition-colors" size={22} />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Enter your city or ZIP code"
                      className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-100 transition-all text-lg shadow-sm"
                    />
                  </div>
                </div>

                {/* Shopping Priorities */}
                <div className="mb-8">
                  <label className="block text-sm font-bold mb-4 text-gray-700">Shopping Priorities</label>
                  <div className="grid grid-cols-2 gap-4">
                    {priorities.map(priority => {
                      const Icon = priority.icon;
                      const isSelected = userPreferences.priorities.includes(priority.id);
                      return (
                        <button
                          key={priority.id}
                          onClick={() => handlePreferenceToggle('priorities', priority.id)}
                          className={`group p-6 rounded-2xl border-2 transition-all duration-300 relative overflow-hidden ${
                            isSelected 
                              ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50 shadow-lg scale-105' 
                              : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                          }`}
                        >
                          {isSelected && (
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-purple-100/50 animate-pulse"></div>
                          )}
                          <div className="relative">
                            <Icon className={`mb-3 transition-all ${isSelected ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}`} size={32} />
                            <p className={`font-bold text-lg mb-1 ${isSelected ? 'text-blue-600' : 'text-gray-700'}`}>
                              {priority.label}
                            </p>
                            <p className="text-sm text-gray-500">{priority.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Range */}
                <div className="mb-8">
                  <label className="block text-sm font-bold mb-4 text-gray-700">Budget Range</label>
                  <div className="grid grid-cols-4 gap-3">
                    {['low', 'medium', 'high', 'premium'].map(budget => (
                      <button
                        key={budget}
                        onClick={() => setUserPreferences(prev => ({ ...prev, budget }))}
                        className={`py-4 rounded-xl border-2 transition-all capitalize font-semibold text-lg ${
                          userPreferences.budget === budget
                            ? 'border-blue-500 bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg scale-105'
                            : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:shadow-md'
                        }`}
                      >
                        {budget}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={searchProducts}
                  disabled={!searchQuery || !location}
                  className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white py-5 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-3 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <Search size={24} className="relative z-10" />
                  <span className="relative z-10">Search Best Deals with AI</span>
                </button>
              </div>
            </div>
          )}

          {/* Results Step */}
          {step === 'results' && (
            <div className="space-y-6 animate-fadeIn">
              {aiInsights && (
                <div className="backdrop-blur-xl bg-gradient-to-r from-blue-600/90 to-purple-600/90 text-white rounded-2xl shadow-2xl p-6 flex items-center gap-4 border border-white/20">
                  <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                    <Sparkles size={28} />
                  </div>
                  <div>
                    <p className="font-bold text-lg">AI Analysis Complete</p>
                    <p className="text-blue-100">{aiInsights}</p>
                  </div>
                </div>
              )}

              <div className="backdrop-blur-xl bg-white/95 rounded-3xl shadow-2xl p-8 border border-white/20">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Best Matches for "{searchQuery}"
                  </h2>
                  <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold px-4 py-2 rounded-lg hover:bg-blue-50 transition-all">
                    <Filter size={20} />
                    Filters
                  </button>
                </div>

                {isSearching ? (
                  <div className="text-center py-16">
                    <div className="relative w-16 h-16 mx-auto mb-6">
                      <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                    </div>
                    <p className="text-gray-600 font-medium text-lg">AI is comparing prices across multiple stores...</p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {products.map((product, index) => (
                      <div 
                        key={product.id} 
                        className="group border-2 border-gray-200 rounded-2xl p-6 hover:border-blue-300 hover:shadow-xl transition-all duration-300 bg-white"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex items-start gap-6">
                          <div className="relative flex-shrink-0">
                            <div className="w-32 h-32 rounded-xl overflow-hidden bg-gray-100 shadow-md">
                              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                            </div>
                            <div className="absolute -top-2 -right-2 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                              {product.match}% Match
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-xl mb-2 group-hover:text-blue-600 transition-colors">{product.name}</h3>
                            <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                              <div className="flex items-center gap-1">
                                <Star className="text-yellow-400 fill-yellow-400" size={18} />
                                <span className="font-bold text-gray-900">{product.rating}</span>
                                <span>({product.reviews.toLocaleString()} reviews)</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Truck size={18} className="text-blue-600" />
                                <span className="font-semibold">{product.delivery}</span>
                              </div>
                              <span className="font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg">{product.store}</span>
                            </div>
                            <div className="flex items-center gap-6">
                              <div>
                                <span className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                  ${product.price}
                                </span>
                              </div>
                              <button
                                onClick={() => addToCart(product)}
                                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2 font-semibold"
                              >
                                <ShoppingCart size={20} />
                                Add to Cart
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="backdrop-blur-xl bg-white/95 rounded-3xl shadow-2xl p-8 border border-white/20">
                  <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Your Cart ({cart.length} items)
                  </h3>
                  <div className="space-y-4 mb-6">
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                        <div className="flex items-center gap-4">
                          <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover shadow-md" />
                          <div>
                            <p className="font-bold text-gray-900">{item.name}</p>
                            <p className="text-sm text-gray-600">${item.price}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-600 hover:text-red-700 font-bold px-4 py-2 rounded-lg hover:bg-red-50 transition-all"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="border-t-2 border-gray-200 pt-6 flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900">Total: <span className="text-blue-600">${getTotalPrice()}</span></span>
                    <button
                      onClick={proceedToCheckout}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all"
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Payment Step */}
          {step === 'payment' && (
            <div className="max-w-3xl mx-auto animate-fadeIn">
              <div className="backdrop-blur-xl bg-white/95 rounded-3xl shadow-2xl p-8 border border-white/20">
                <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-xl">
                    <CreditCard className="text-white" size={28} />
                  </div>
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Secure Payment</span>
                </h2>

                <div className="mb-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
                  <h3 className="font-bold text-lg mb-4 text-gray-900">Order Summary</h3>
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between mb-3 pb-3 border-b border-blue-100 last:border-0">
                      <span className="text-gray-700 font-medium">{item.name}</span>
                      <span className="font-bold text-blue-600">${item.price}</span>
                    </div>
                  ))}
                  <div className="mt-4 pt-4 border-t-2 border-blue-200 flex justify-between text-xl font-bold">
                    <span className="text-gray-900">Total</span>
                    <span className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">${getTotalPrice()}</span>
                  </div>
                </div>

                <div className="space-y-5 mb-8">
                  <div>
                    <label className="block text-sm font-bold mb-2 text-gray-700">Card Number</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all text-lg"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold mb-2 text-gray-700">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all text-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2 text-gray-700">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all text-lg"
                      />
                    </div>
                  </div>
                </div>

                <button
                  onClick={completePayment}
                  className="w-full bg-gradient-to-r from-green-500 via-emerald-600 to-teal-600 text-white py-5 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3 relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-600 via-emerald-600 to-green-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <CreditCard size={24} className="relative z-10" />
                  <span className="relative z-10">Complete Payment - ${getTotalPrice()}</span>
                </button>

                <div className="mt-6 text-center">
                  <div className="inline-flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-full">
                    <Shield size={16} className="text-green-600" />
                    <span className="font-semibold">Secured by 256-bit SSL encryption</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(50px, 50px) scale(1.05);
          }
        }
        
        .animate-blob {
          animation: blob 20s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ShoppingAssistant;
