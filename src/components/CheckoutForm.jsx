import React, { useEffect, useState } from "react";
import { Form, useActionData, useNavigation } from "react-router-dom";
import axios from "axios";
import { useGlobalContext } from "../Context";
import { ShoppingBag, User, MapPin, CreditCard, Check, Package, Truck, Shield, AlertCircle } from "lucide-react";

export const CheckoutAction = async ({ request }) => {
  const formData = await request.formData();

  const user = {
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
  };

  const shippingAddress = {
    address: formData.get("address"),
    city: formData.get("city"),
    state: formData.get("state"),
    pincode: formData.get("pincode"),
  };

  try {
    const cartRes = await axios.get("http://localhost:5000/api/cart", { withCredentials: true });
    const products = cartRes.data.cart || [];
    console.log(products);

    // Include images and other cart data when creating order
    const productsWithImages = products.map(item => ({
      ...item,
      images: item.images || [],
      image: item.image || null
    }));

    const amount = products.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const res = await axios.post(
      "http://localhost:5000/api/orders/create-order",
      { user, shippingAddress, products: productsWithImages, amount },
      { withCredentials: true }
    );
    console.log(res.data);
    return res.data;
  } catch (err) {
    return { error: "Something went wrong while creating order" };
  }
};

const Checkout = () => {
  const navigation = useNavigation();
  const actionData = useActionData();
  const isSubmitting = navigation.state === "submitting";

  const { checkOutHandler, setOrderId, cart, loading } = useGlobalContext();
  const [orderCreated, setOrderCreated] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 999 ? 0 : 99;
  const total = subtotal + deliveryFee;

  // After order creation
  useEffect(() => {
    if (actionData?.success) {
      setOrderCreated(true);
      setCurrentStep(3);
      setOrderId(actionData.order._id);
    }
  }, [actionData, setOrderId]);

  // Progress steps
  const steps = [
    { id: 1, name: "Review Cart", icon: ShoppingBag },
    { id: 2, name: "Shipping Details", icon: User },
    { id: 3, name: "Payment", icon: CreditCard }
  ];

  // Helper function to get product image
  const getProductImage = (item) => {
    if (item.images && item.images.length > 0) {
      return item.images[0].url || item.images[0];
    }
    return item.image;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your cart...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Secure Checkout</h1>
          <p className="text-gray-600">Complete your purchase in a few simple steps</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isCompleted = currentStep > step.id;

              return (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${isCompleted
                    ? 'bg-green-500 border-green-500 text-white'
                    : isActive
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white border-gray-300 text-gray-400'
                    }`}>
                    {isCompleted ? <Check className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                  </div>
                  <span className={`ml-3 font-medium hidden sm:block ${isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                    }`}>
                    {step.name}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-4 ${currentStep > step.id ? 'bg-green-500' : 'bg-gray-300'
                      }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Empty Cart Check */}
        {cart.length === 0 && !orderCreated && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some products to your cart to continue</p>
            <button
              onClick={() => window.location.href = '/products'}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}

        {cart.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Cart Review Step */}
              {currentStep === 1 && (
                <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center">
                      <ShoppingBag className="w-6 h-6 text-blue-600 mr-3" />
                      <h2 className="text-xl font-semibold text-gray-900">Review Your Items</h2>
                    </div>
                    <span className="text-sm text-gray-500">{cart.length} items</span>
                  </div>

                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.productId} className="flex items-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                        <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mr-4 flex-shrink-0 overflow-hidden">
                          {getProductImage(item) ? (
                            <img
                              src={getProductImage(item)}
                              alt={item.title}
                              className="w-full h-full object-cover rounded-lg"
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                              }}
                            />
                          ) : (
                            <Package className="w-8 h-8 text-gray-400" />
                          )}
                          <div className="w-full h-full items-center justify-center hidden">
                            <Package className="w-8 h-8 text-gray-400" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-gray-900 truncate">{item.title}</h3>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {item.size && (
                              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                                Size: {item.size}
                              </span>
                            )}
                            {item.color && (
                              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                                Color: {item.color}
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 text-sm mt-1">Qty: {item.quantity}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="font-semibold text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                          <p className="text-gray-500 text-sm">₹{item.price.toLocaleString()} each</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end mt-6">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Continue to Shipping
                    </button>
                  </div>
                </div>
              )}

              {/* Shipping Form Step */}
              {currentStep === 2 && !orderCreated && (
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="flex items-center mb-6">
                    <User className="w-6 h-6 text-blue-600 mr-3" />
                    <h2 className="text-xl font-semibold text-gray-900">Shipping Information</h2>
                  </div>

                  {/* Error Display */}
                  {actionData?.error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center">
                      <AlertCircle className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" />
                      <p className="text-red-700">{actionData.error}</p>
                    </div>
                  )}

                  <Form method="post" className="space-y-6">
                    {/* Personal Information */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                          <input
                            type="text"
                            name="name"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            placeholder="Enter your full name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                          <input
                            type="tel"
                            name="phone"
                            required
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            placeholder="+91 98765 43210"
                          />
                        </div>
                      </div>
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    {/* Shipping Address */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-4">Shipping Address</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Address *</label>
                          <textarea
                            name="address"
                            required
                            rows="3"
                            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            placeholder="House/Flat No., Building Name, Street"
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                            <input
                              type="text"
                              name="city"
                              required
                              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                              placeholder="City"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
                            <input
                              type="text"
                              name="state"
                              required
                              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                              placeholder="State"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Pincode *</label>
                            <input
                              type="text"
                              name="pincode"
                              required
                              pattern="[0-9]{6}"
                              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                              placeholder="123456"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between pt-6">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(1)}
                        className="text-gray-600 px-6 py-3 rounded-xl font-semibold hover:text-gray-800 transition-colors"
                      >
                        ← Back to Cart
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center">
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                            Creating Order...
                          </div>
                        ) : (
                          "Place Order"
                        )}
                      </button>
                    </div>
                  </Form>
                </div>
              )}

              {/* Order Success & Payment Step */}
              {orderCreated && currentStep === 3 && actionData?.order && (
                <div className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Check className="w-8 h-8 text-green-600" />
                    </div>
                    <h2 className="text-2xl font-semibold text-gray-900 mb-2">Order Created Successfully!</h2>
                    <p className="text-gray-600">Order ID: #{actionData.order._id.slice(-8).toUpperCase()}</p>
                  </div>

                  {/* Order Details */}
                  <div className="bg-gray-50 rounded-xl p-6 mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Details</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                          <User className="w-4 h-4 mr-2 text-blue-600" />
                          Customer Information
                        </h4>
                        <p className="text-gray-600">{actionData.order.user.name}</p>
                        <p className="text-gray-600">{actionData.order.user.email}</p>
                        <p className="text-gray-600">{actionData.order.user.phone}</p>
                      </div>

                      <div>
                        <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                          <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                          Shipping Address
                        </h4>
                        <p className="text-gray-600">
                          {actionData.order.shippingAddress.address}<br />
                          {actionData.order.shippingAddress.city}, {actionData.order.shippingAddress.state}<br />
                          Pincode: {actionData.order.shippingAddress.pincode}
                        </p>
                      </div>
                    </div>

                    <div className="border-t pt-4">
                      <h4 className="font-medium text-gray-900 mb-3">Order Items</h4>
                      <div className="space-y-3">
                        {actionData.order.products.map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                            <div className="flex items-center space-x-3">
                              <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden">
                                {(item.images && item.images.length > 0) ? (
                                  <img
                                    src={item.images[0].url || item.images[0]}
                                    alt={item.title}
                                    className="w-full h-full object-cover rounded-lg"
                                    onError={(e) => {
                                      e.target.style.display = 'none';
                                      e.target.nextSibling.style.display = 'flex';
                                    }}
                                  />
                                ) : item.image ? (
                                  <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover rounded-lg"
                                    onError={(e) => {
                                      e.target.style.display = 'none';
                                      e.target.nextSibling.style.display = 'flex';
                                    }}
                                  />
                                ) : (
                                  <Package className="w-6 h-6 text-gray-400" />
                                )}
                                <div className="w-full h-full items-center justify-center hidden">
                                  <Package className="w-6 h-6 text-gray-400" />
                                </div>
                              </div>
                              <div>
                                <span className="text-gray-800 font-medium block">{item.title}</span>
                                <div className="text-sm text-gray-600">
                                  {item.selectedSize && `Size: ${item.selectedSize}`}
                                  {item.selectedSize && item.selectedColor && " | "}
                                  {item.selectedColor && `Color: ${item.selectedColor}`}
                                  {" | "}Qty: {item.quantity}
                                </div>
                              </div>
                            </div>
                            <span className="font-medium">₹{(item.price * item.quantity).toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-xl p-1">
                    <button
                      onClick={() => checkOutHandler(actionData.order.amount, actionData.order._id)}
                      className="w-full bg-white text-white bg-clip-text bg-gradient-to-r from-green-500 to-blue-600 py-4 rounded-lg font-bold text-lg hover:bg-gray-50 transition-colors"
                    >

                      Complete Payment - ₹{actionData.order.amount.toLocaleString()}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal ({cart.length} items)</span>
                    <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className="font-medium">
                      {deliveryFee === 0 ? (
                        <span className="text-green-600 font-semibold">Free</span>
                      ) : (
                        `₹${deliveryFee}`
                      )}
                    </span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span>₹{total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Trust Indicators */}
                <div className="border-t pt-6 space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Shield className="w-4 h-4 mr-2 text-green-600" />
                    Secure 256-bit SSL encryption
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Truck className="w-4 h-4 mr-2 text-blue-600" />
                    Free delivery on orders above ₹999
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Package className="w-4 h-4 mr-2 text-purple-600" />
                    Easy returns within 7 days
                  </div>
                </div>

                {/* Free Delivery Incentive */}
                {subtotal < 999 && subtotal > 0 && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-800 font-medium">
                      🎉 Add ₹{(999 - subtotal).toLocaleString()} more to get free delivery!
                    </p>
                  </div>
                )}

                {/* Success Message */}
                {actionData?.success && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm text-green-800 font-medium">
                      ✅ {actionData.success}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;