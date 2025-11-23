import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Package, Mail, Calendar, DollarSign } from 'lucide-react';
import { mockApi } from '../../services/mockApi';
import StatusBadge from '../../components/common/StatusBadge';

const StoreDetails = () => {
    const { storeId } = useParams();
    const [store, setStore] = useState(null);
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    const [products, setProducts] = useState([]);
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', minQty: 100, material: 'Corrugated', finish: 'Matte' });

    const fetchStoreProducts = async () => {
        try {
            const allProducts = await mockApi.products.list(storeId);
            setProducts(allProducts);
        } catch (error) {
            console.error('Failed to fetch store products', error);
        }
    };

    const handleUpdateStatus = async (orderId, newStatus) => {
        try {
            await mockApi.orders.updateStatus(orderId, newStatus);
            // Refresh orders
            const storeOrders = await mockApi.orders.list(storeId);
            setOrders(storeOrders);
            alert(`Order status updated to ${newStatus}`);
        } catch (error) {
            console.error('Failed to update order status', error);
            alert('Failed to update order status');
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const storeOrders = await mockApi.orders.list(storeId);
                setOrders(storeOrders);

                if (storeOrders.length > 0) {
                    setStore({
                        id: storeId,
                        name: storeOrders[0].contactName || 'Store User',
                        email: storeOrders[0].contactEmail || 'No email found'
                    });
                } else {
                    setStore({ id: storeId, name: 'Store Account', email: 'Details not available without orders' });
                }

                await fetchStoreProducts();

            } catch (error) {
                console.error('Failed to fetch store details', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [storeId]);

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await mockApi.products.create({
                ...newProduct,
                storeId: storeId,
                image: 'https://via.placeholder.com/300' // Placeholder for now
            });
            setIsProductModalOpen(false);
            setNewProduct({ name: '', description: '', price: '', minQty: 100, material: 'Corrugated', finish: 'Matte' });
            fetchStoreProducts();
            alert('Product added to store successfully');
        } catch (error) {
            console.error('Failed to add product', error);
            alert('Failed to add product');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <Link to="/admin/stores" className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4">
                        <ArrowLeft className="w-4 h-4 mr-1" />
                        Back to Stores
                    </Link>
                    <div className="flex justify-between items-center">
                        <h1 className="text-3xl font-bold text-gray-900">Store Details</h1>
                        <button
                            onClick={() => setIsProductModalOpen(true)}
                            className="bg-teal-600 text-white px-4 py-2 rounded-lg hover:bg-teal-700 flex items-center"
                        >
                            <Package className="w-4 h-4 mr-2" />
                            Add Product to Store
                        </button>
                    </div>
                    {store && (
                        <div className="mt-4 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                            <div className="flex items-center space-x-4">
                                <div className="p-3 bg-teal-50 rounded-full">
                                    <Package className="w-6 h-6 text-teal-600" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900">{store.name}</h2>
                                    <div className="flex items-center text-gray-500 mt-1">
                                        <Mail className="w-4 h-4 mr-1" />
                                        {store.email}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Products Section */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
                    <div className="p-6 border-b border-gray-200">
                        <h3 className="text-lg font-bold text-gray-900">Store Products</h3>
                    </div>
                    {products.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            No products assigned to this store yet.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                            {products.map(product => (
                                <div key={product.id} className="border rounded-lg p-4 flex flex-col">
                                    <img src={product.image} alt={product.name} className="w-full h-32 object-cover rounded-md mb-4" />
                                    <h4 className="font-bold text-lg">{product.name}</h4>
                                    <p className="text-sm text-gray-500 mb-2">{product.description}</p>
                                    <div className="mt-auto pt-2 border-t flex justify-between text-sm">
                                        <span className="bg-gray-100 px-2 py-1 rounded">Min: {product.minQty}</span>
                                        <span className="text-teal-600 font-medium">{product.material}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <h3 className="text-lg font-bold text-gray-900">Order History</h3>
                    </div>

                    {orders.length === 0 ? (
                        <div className="p-12 text-center text-gray-500">
                            No orders found for this store.
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {orders.map((order) => (
                                        <tr key={order.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-teal-600">
                                                #{order.id.slice(-6).toUpperCase()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {order.quantity}x {order.material}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                ${order.price.totalPrice}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <StatusBadge status={order.status} />
                                                {order.transactionId && (
                                                    <div className="text-xs text-gray-500 mt-1">
                                                        Tx: {order.transactionId}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                {order.status === 'pending' && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(order.id, 'accepted')}
                                                        className="text-teal-600 hover:text-teal-900 bg-teal-50 px-3 py-1 rounded-full text-xs font-semibold"
                                                    >
                                                        Accept Order
                                                    </button>
                                                )}
                                                {order.status === 'payment_submitted' && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(order.id, 'placed')}
                                                        className="text-green-600 hover:text-green-900 bg-green-50 px-3 py-1 rounded-full text-xs font-semibold"
                                                    >
                                                        Confirm Payment
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Add Product Modal */}
            {isProductModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
                        <h3 className="text-xl font-bold mb-4">Add Product to Store</h3>
                        <form onSubmit={handleAddProduct} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                    value={newProduct.name}
                                    onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea
                                    required
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                                    value={newProduct.description}
                                    onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Material</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                        value={newProduct.material}
                                        onChange={e => setNewProduct({ ...newProduct, material: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Min Qty</label>
                                    <input
                                        type="number"
                                        required
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                                        value={newProduct.minQty}
                                        onChange={e => setNewProduct({ ...newProduct, minQty: parseInt(e.target.value) })}
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end space-x-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setIsProductModalOpen(false)}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700"
                                >
                                    Add Product
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StoreDetails;
