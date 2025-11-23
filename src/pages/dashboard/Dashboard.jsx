import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, Calendar, DollarSign } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { mockApi } from '../../services/mockApi';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';

const Dashboard = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await mockApi.orders.list(user.id);
                setOrders(data);
            } catch (error) {
                console.error('Failed to fetch orders', error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchOrders();
        }
    }, [user]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
                        <p className="mt-1 text-gray-600">Manage and track your custom packaging orders</p>
                    </div>
                    <Link to="/store">
                        <Button>Create New Order</Button>
                    </Link>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                        <div className="mx-auto h-12 w-12 text-gray-400 mb-4">
                            <Package className="h-12 w-12" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">No orders yet</h3>
                        <p className="mt-2 text-gray-500">Get started by creating your first custom box order.</p>
                        <div className="mt-6">
                            <Link to="/store">
                                <Button>Build a Box</Button>
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="bg-white shadow-sm rounded-xl overflow-hidden">
                        <ul className="divide-y divide-gray-200">
                            {orders.map((order) => (
                                <li key={order.id} className="hover:bg-gray-50 transition-colors duration-150">
                                    <Link to={`/order/${order.id}`} className="block">
                                        <div className="px-6 py-6 sm:px-6">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center truncate">
                                                    <div className="flex-shrink-0 h-10 w-10 bg-teal-100 rounded-lg flex items-center justify-center text-teal-600">
                                                        <Package className="h-6 w-6" />
                                                    </div>
                                                    <div className="ml-4 truncate">
                                                        <div className="flex items-center space-x-3">
                                                            <p className="text-sm font-medium text-teal-600 truncate">
                                                                Order #{order.id.slice(-6).toUpperCase()}
                                                            </p>
                                                            <StatusBadge status={order.status} />
                                                        </div>
                                                        <p className="mt-1 text-sm text-gray-500 truncate">
                                                            {order.quantity} units • {order.length}x{order.width}x{order.height} {order.unit} • {order.material}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="ml-2 flex-shrink-0 flex flex-col items-end">
                                                    <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                        ${order.price.totalPrice}
                                                    </p>
                                                    <p className="mt-1 text-xs text-gray-500 flex items-center">
                                                        <Calendar className="w-3 h-3 mr-1" />
                                                        {new Date(order.createdAt).toLocaleDateString()}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
