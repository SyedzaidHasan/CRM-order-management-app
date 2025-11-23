import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { mockApi } from '../../services/mockApi';
import Button from '../../components/common/Button';

const Cart = () => {
    const { cartItems, removeFromCart, clearCart, getCartTotal } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleCheckout = async () => {
        if (!user) {
            navigate('/signin?redirect=/cart');
            return;
        }

        if (cartItems.length === 0) return;

        setIsSubmitting(true);
        try {
            const orderData = {
                userId: user.id,
                items: cartItems,
                price: {
                    totalPrice: getCartTotal()
                },
                status: 'pending',
                createdAt: new Date().toISOString(),
                // Use contact info from the first item or user profile if available
                // For now, we'll assume the user profile has this or we might need a checkout form
                // But to keep it simple as per plan, we'll just use user info
                contactName: user.name,
                contactEmail: user.email,
                shippingAddress: cartItems[0].shippingAddress,
                city: cartItems[0].city,
                postalCode: cartItems[0].postalCode,
                storeId: user.role === 'store' ? user.id : null // Link order to store
            };

            await mockApi.orders.create(orderData);
            clearCart();
            navigate('/dashboard');
        } catch (error) {
            console.error('Checkout failed', error);
            alert('Checkout failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <div className="mx-auto h-24 w-24 bg-teal-100 rounded-full flex items-center justify-center mb-6">
                        <ShoppingBag className="h-12 w-12 text-teal-600" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Your cart is empty</h2>
                    <p className="text-lg text-gray-600 mb-8">Looks like you haven't added any custom boxes yet.</p>
                    <Link to="/products">
                        <Button size="lg" className="flex items-center mx-auto">
                            Start Customizing <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cartItems.map((item, index) => (
                            <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden p-6 flex flex-col sm:flex-row gap-6">
                                <div className="w-full sm:w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                    <img
                                        src={item.productImage || 'https://via.placeholder.com/150'}
                                        alt={item.productName}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">{item.productName}</h3>
                                            <p className="text-sm text-gray-500 mt-1">
                                                {item.length} x {item.width} x {item.height} {item.unit}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(index)}
                                            className="text-gray-400 hover:text-red-600 transition-colors"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <span className="text-gray-500">Material:</span>
                                            <span className="ml-2 font-medium text-gray-900">{item.material}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Finish:</span>
                                            <span className="ml-2 font-medium text-gray-900">{item.finish}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Quantity:</span>
                                            <span className="ml-2 font-medium text-gray-900">{item.quantity}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Print:</span>
                                            <span className="ml-2 font-medium text-gray-900">{item.printType}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right flex flex-col justify-between">
                                    <div className="text-lg font-bold text-teal-600">
                                        ${item.price.totalPrice.toFixed(2)}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                        ${item.price.unitPrice.toFixed(2)} / unit
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                            <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal ({cartItems.length} items)</span>
                                    <span>${getCartTotal().toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span className="text-teal-600 font-medium">Calculated at next step</span>
                                </div>
                                <div className="border-t border-gray-200 pt-4 flex justify-between text-lg font-bold text-gray-900">
                                    <span>Total</span>
                                    <span>${getCartTotal().toFixed(2)}</span>
                                </div>
                            </div>

                            <Button
                                onClick={handleCheckout}
                                className="w-full py-4 text-lg"
                                isLoading={isSubmitting}
                            >
                                Proceed to Checkout
                            </Button>

                            <p className="mt-4 text-xs text-center text-gray-500">
                                By proceeding, you agree to our Terms of Service and Privacy Policy.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
