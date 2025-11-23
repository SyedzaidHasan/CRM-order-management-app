import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Store, Plus, Trash2, Search, Mail, Lock, Building } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockApi } from '../../services/mockApi';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const StoreManagement = () => {
    const [stores, setStores] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isCreating, setIsCreating] = useState(false);
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const fetchStores = async () => {
        try {
            // In a real API we'd have a specific endpoint, here we filter users
            const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
            const storeAccounts = allUsers.filter(u => u.role === 'store');
            setStores(storeAccounts);
        } catch (error) {
            console.error('Failed to fetch stores', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStores();
    }, []);

    const onSubmit = async (data) => {
        setIsCreating(true);
        try {
            const newUser = {
                id: 'store-' + Date.now(),
                name: data.storeName,
                email: data.email,
                password: data.password,
                role: 'store',
                createdAt: new Date().toISOString()
            };

            const users = JSON.parse(localStorage.getItem('users') || '[]');
            if (users.find(u => u.email === data.email)) {
                alert('Email already exists');
                setIsCreating(false);
                return;
            }

            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));

            reset();
            fetchStores();
            alert('Store account created successfully');
        } catch (error) {
            console.error('Failed to create store', error);
            alert('Failed to create store');
        } finally {
            setIsCreating(false);
        }
    };

    const handleDelete = (userId) => {

        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const updatedUsers = users.filter(u => u.id !== userId);
        localStorage.setItem('users', JSON.stringify(updatedUsers));
        fetchStores();
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Store Management</h1>
                    <p className="mt-1 text-gray-600">Create and manage B2B store accounts.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Create Store Form */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <div className="flex items-center mb-6">
                                <div className="p-2 bg-teal-100 rounded-lg text-teal-600 mr-3">
                                    <Plus className="w-5 h-5" />
                                </div>
                                <h2 className="text-lg font-bold text-gray-900">Add New Store</h2>
                            </div>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                <Input
                                    label="Store Name"
                                    {...register('storeName', { required: 'Store Name is required' })}
                                    error={errors.storeName}
                                    placeholder="e.g. Acme Corp"
                                />
                                <Input
                                    label="Email"
                                    type="email"
                                    {...register('email', { required: 'Email is required' })}
                                    error={errors.email}
                                    placeholder="store@example.com"
                                />
                                <Input
                                    label="Password"
                                    type="password"
                                    {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 chars' } })}
                                    error={errors.password}
                                    placeholder="******"
                                />

                                <Button type="submit" className="w-full" isLoading={isCreating}>
                                    Create Account
                                </Button>
                            </form>
                        </div>
                    </div>

                    {/* Store List */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                                <h2 className="text-lg font-bold text-gray-900 flex items-center">
                                    <Store className="w-5 h-5 mr-2 text-gray-500" />
                                    Active Stores
                                </h2>
                                <span className="bg-teal-100 text-teal-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                    {stores.length} Total
                                </span>
                            </div>

                            {loading ? (
                                <div className="p-8 text-center">
                                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-teal-600 mx-auto"></div>
                                </div>
                            ) : stores.length === 0 ? (
                                <div className="p-8 text-center text-gray-500">
                                    No store accounts created yet.
                                </div>
                            ) : (
                                <ul className="divide-y divide-gray-200">
                                    {stores.map((store) => (
                                        <tr key={store.id} className="hover:bg-gray-50 group">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <Link to={`/admin/stores/${store.id}`} className="block">
                                                    <div className="flex items-center">
                                                        <div className="flex-shrink-0 h-10 w-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                                                            <Store className="h-5 w-5" />
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="text-sm font-medium text-gray-900 group-hover:text-teal-600 transition-colors">{store.name}</div>
                                                        </div>
                                                    </div>
                                                </Link>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <Link to={`/admin/stores/${store.id}`} className="block">
                                                    <div className="text-sm text-gray-500">{store.email}</div>
                                                </Link>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                    Active
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {new Date(store.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        handleDelete(store.id);
                                                    }}
                                                    className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded-full transition-colors"
                                                    title="Delete Store"
                                                >
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StoreManagement;
