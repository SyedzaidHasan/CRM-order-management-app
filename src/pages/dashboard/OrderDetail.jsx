import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Package, ArrowLeft, Calendar, MapPin, Phone, Mail, FileText, Truck, DollarSign, Check } from 'lucide-react';
import { mockApi } from '../../services/mockApi';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';

const OrderDetail = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const handlePaymentSubmit = async (transactionId) => {
        try {
            await mockApi.orders.update(id, {
                transactionId,
                status: 'payment_submitted'
            });
            // Refresh order
            const updatedOrder = await mockApi.orders.getById(id);
            setOrder(updatedOrder);
            alert('Payment details submitted successfully!');
        } catch (error) {
            console.error('Failed to submit payment', error);
            alert('Failed to submit payment');
        }
    };

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const data = await mockApi.orders.getById(id);
                setOrder(data);
            } catch (err) {
                setError('Order not found');
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-600"></div>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Order Not Found</h2>
                <Link to="/dashboard">
                    <Button variant="outline">Return to Dashboard</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-8 flex items-center justify-between">
                        <Link to="/dashboard" className="flex items-center text-gray-600 hover:text-teal-600 transition-colors">
                            <ArrowLeft className="w-5 h-5 mr-2" />
                            Back to Orders
                        </Link>
                        <div className="flex items-center space-x-4">
                            <span className="text-sm text-gray-500">Order ID: {order.id}</span>
                            <StatusBadge status={order.status} />
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                        {/* Header */}
                        <div className="px-6 py-8 border-b border-gray-200 bg-gray-50">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">Order Details</h1>
                                    <p className="text-gray-500 mt-1 flex items-center">
                                        <Calendar className="w-4 h-4 mr-2" />
                                        Placed on {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString()}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-gray-500">Total Amount</p>
                                    <p className="text-3xl font-bold text-teal-600">${order.price.totalPrice}</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 lg:p-8 grid md:grid-cols-2 gap-8">
                            {/* Specifications */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                    <Package className="w-5 h-5 mr-2 text-teal-600" />
                                    Order Items
                                </h3>
                                {order.items ? (
                                    <div className="space-y-6">
                                        {order.items.map((item, index) => (
                                            <div key={index} className="bg-gray-50 p-4 rounded-lg">
                                                <h4 className="font-bold text-gray-900 mb-2">{item.productName}</h4>
                                                <dl className="space-y-2 text-sm">
                                                    <div className="flex justify-between">
                                                        <dt className="text-gray-500">Quantity</dt>
                                                        <dd className="font-medium text-gray-900">{item.quantity} units</dd>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <dt className="text-gray-500">Dimensions</dt>
                                                        <dd className="font-medium text-gray-900">
                                                            {item.length} x {item.width} x {item.height} {item.unit}
                                                        </dd>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <dt className="text-gray-500">Material</dt>
                                                        <dd className="font-medium text-gray-900">{item.material}</dd>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <dt className="text-gray-500">Finish</dt>
                                                        <dd className="font-medium text-gray-900">{item.finish}</dd>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <dt className="text-gray-500">Print Type</dt>
                                                        <dd className="font-medium text-gray-900">{item.printType}</dd>
                                                    </div>
                                                </dl>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <dl className="space-y-3 text-sm">
                                        <div className="flex justify-between py-2 border-b border-gray-100">
                                            <dt className="text-gray-500">Quantity</dt>
                                            <dd className="font-medium text-gray-900">{order.quantity} units</dd>
                                        </div>
                                        <div className="flex justify-between py-2 border-b border-gray-100">
                                            <dt className="text-gray-500">Dimensions</dt>
                                            <dd className="font-medium text-gray-900">
                                                {order.length} x {order.width} x {order.height} {order.unit}
                                            </dd>
                                        </div>
                                        <div className="flex justify-between py-2 border-b border-gray-100">
                                            <dt className="text-gray-500">Material</dt>
                                            <dd className="font-medium text-gray-900">{order.material}</dd>
                                        </div>
                                        <div className="flex justify-between py-2 border-b border-gray-100">
                                            <dt className="text-gray-500">Print Type</dt>
                                            <dd className="font-medium text-gray-900">{order.printType}</dd>
                                        </div>
                                        <div className="flex justify-between py-2 border-b border-gray-100">
                                            <dt className="text-gray-500">Coating</dt>
                                            <dd className="font-medium text-gray-900">{order.coating}</dd>
                                        </div>
                                    </dl>
                                )}
                            </div>

                            {/* Shipping & Contact */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                    <Truck className="w-5 h-5 mr-2 text-teal-600" />
                                    Shipping & Contact
                                </h3>
                                <div className="space-y-4 text-sm">
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <p className="font-medium text-gray-900 mb-2 flex items-center">
                                            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                                            Shipping Address
                                        </p>
                                        <p className="text-gray-600 ml-6">
                                            {order.shippingAddress}<br />
                                            {order.city}, {order.postalCode}
                                        </p>
                                    </div>

                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <p className="font-medium text-gray-900 mb-2">Contact Info</p>
                                        <div className="space-y-2 ml-1">
                                            <p className="flex items-center text-gray-600">
                                                <UserIcon className="w-4 h-4 mr-2 text-gray-400" />
                                                {order.contactName}
                                            </p>
                                            <p className="flex items-center text-gray-600">
                                                <Mail className="w-4 h-4 mr-2 text-gray-400" />
                                                {order.contactEmail}
                                            </p>
                                            <p className="flex items-center text-gray-600">
                                                <Phone className="w-4 h-4 mr-2 text-gray-400" />
                                                {order.contactPhone}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Artwork Files */}
                            <div className="md:col-span-2">
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                    <FileText className="w-5 h-5 mr-2 text-teal-600" />
                                    Uploaded Artwork
                                </h3>
                                {order.files && order.files.length > 0 ? (
                                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {order.files.map((file, index) => (
                                            <div key={index} className="flex items-center p-3 border border-gray-200 rounded-lg">
                                                <div className="h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 flex-shrink-0">
                                                    {file.type.includes('image') ? (
                                                        <img src={file.url} alt="preview" className="h-10 w-10 object-cover rounded-lg" />
                                                    ) : (
                                                        <FileText className="w-6 h-6" />
                                                    )}
                                                </div>
                                                <div className="ml-3 min-w-0 flex-1">
                                                    <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                                                    <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-gray-500 italic">No artwork files uploaded.</p>
                                )}

                                {order.artInstructions && (
                                    <div className="mt-4">
                                        <p className="text-sm font-medium text-gray-900 mb-1">Instructions:</p>
                                        <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                                            {order.artInstructions}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Payment Section */}
                        {order.status === 'accepted' && (
                            <div className="md:col-span-2 mt-8 border-t pt-8">
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                                    <DollarSign className="w-5 h-5 mr-2 text-teal-600" />
                                    Payment Details
                                </h3>
                                <div className="bg-teal-50 rounded-xl p-6 border border-teal-100">
                                    <p className="text-teal-800 mb-4">
                                        Your order has been accepted! Please transfer the total amount of
                                        <span className="font-bold"> ${order.price.totalPrice}</span> to our bank account and enter the transaction ID below.
                                    </p>
                                    <div className="flex gap-4 items-end">
                                        <div className="flex-1">
                                            <label className="block text-sm font-medium text-teal-900 mb-1">Transaction ID</label>
                                            <input
                                                type="text"
                                                className="w-full border-teal-200 rounded-lg focus:ring-teal-500 focus:border-teal-500"
                                                placeholder="e.g. TRX123456789"
                                                id="transactionIdInput"
                                            />
                                        </div>
                                        <Button
                                            onClick={() => {
                                                const txId = document.getElementById('transactionIdInput').value;
                                                if (txId) handlePaymentSubmit(txId);
                                                else alert('Please enter a transaction ID');
                                            }}
                                        >
                                            Submit Payment
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {order.status === 'payment_submitted' && (
                            <div className="md:col-span-2 mt-8 border-t pt-8">
                                <div className="bg-blue-50 rounded-xl p-6 border border-blue-100 flex items-center">
                                    <div className="mr-4 bg-blue-100 p-2 rounded-full">
                                        <Check className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-blue-900">Payment Submitted</h3>
                                        <p className="text-blue-700">
                                            Transaction ID: <span className="font-mono font-bold">{order.transactionId}</span>.
                                            Waiting for admin confirmation.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>

    );
};

const UserIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);

export default OrderDetail;
