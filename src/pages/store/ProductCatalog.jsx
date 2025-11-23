import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowRight, Plus, Edit2, Trash2, X, ShoppingCart, Eye } from 'lucide-react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { mockApi } from '../../services/mockApi';
import { useAuth } from '../../context/AuthContext';
import { useForm } from 'react-hook-form';
import ProductDetailsModal from '../../components/store/ProductDetailsModal';

const ProductCatalog = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

    const fetchProducts = async () => {
        try {
            // If user is a store (or customer associated with store), filter by their ID
            // For now, assuming user.id is the storeId for store users
            const storeId = user?.role === 'store' ? user.id : null;
            const data = await mockApi.products.list(storeId);
            setProducts(data);
        } catch (error) {
            console.error('Failed to fetch products', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleAddProduct = () => {
        setEditingProduct(null);
        setImageFile(null);
        reset();
        setIsModalOpen(true);
    };

    const handleEditProduct = (product) => {
        setEditingProduct(product);
        setImageFile(null);
        setValue('name', product.name);
        setValue('description', product.description);
        // Image is handled separately via state/preview
        setValue('material', product.material);
        setValue('finish', product.finish);
        setIsModalOpen(true);
    };

    const handleDeleteProduct = async (id) => {
        try {
            await mockApi.products.delete(id);
            fetchProducts();
        } catch (error) {
            console.error('Failed to delete product', error);
            alert('Failed to delete product');
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
        }
    };

    const onSubmit = async (data) => {
        try {
            let imageUrl = editingProduct ? editingProduct.image : '';

            if (imageFile) {
                const uploadResult = await mockApi.uploads.upload(imageFile);
                imageUrl = uploadResult.url;
            }

            if (!imageUrl) {
                alert('Please upload a product image');
                return;
            }

            const formattedData = {
                ...data,
                image: imageUrl
            };

            if (editingProduct) {
                await mockApi.products.update(editingProduct.id, formattedData);
            } else {
                await mockApi.products.create(formattedData);
            }
            setIsModalOpen(false);
            fetchProducts();
        } catch (error) {
            console.error('Failed to save product', error);
            alert('Failed to save product');
        }
    };

    const [detailsProduct, setDetailsProduct] = useState(null);

    const handleViewDetails = (product) => {
        setDetailsProduct(product);
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16 relative">
                    <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Our Products</h1>
                    <p className="mt-4 text-lg text-gray-600">
                        Select a packaging type to start customizing your order.
                    </p>

                    {user && user.role === 'admin' && (
                        <div className="mt-6">
                            <Button onClick={handleAddProduct} className="flex items-center mx-auto">
                                <Plus className="w-4 h-4 mr-2" />
                                Add New Product
                            </Button>
                        </div>
                    )}
                </div>

                {loading ? (
                    <div className="flex justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-600"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col relative group">
                                <div className="h-48 overflow-hidden bg-gray-200 relative">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                                    />
                                    {user && user.role === 'admin' && (
                                        <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                            <button
                                                onClick={(e) => { e.preventDefault(); handleEditProduct(product); }}
                                                className="p-2 bg-white rounded-full shadow text-gray-700 hover:text-teal-600"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={(e) => { e.preventDefault(); handleDeleteProduct(product.id); }}
                                                className="p-2 bg-white rounded-full shadow text-gray-700 hover:text-red-600"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                                    <p className="text-gray-600 text-sm mb-4 flex-1">{product.description}</p>

                                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                                        <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                            Min Qty: {product.minQty}
                                        </span>
                                        <div className="flex space-x-2">
                                            <button
                                                onClick={() => handleViewDetails(product)}
                                                title="View Details"
                                                className="p-2 text-teal-600 hover:bg-teal-50 rounded-full transition-colors"
                                            >
                                                <Eye className="w-5 h-5" />
                                            </button>
                                            <Link to={`/store?product=${product.id}`} title="Add to Cart">
                                                <button className="p-2 text-teal-600 hover:bg-teal-50 rounded-full transition-colors">
                                                    <ShoppingCart className="w-5 h-5" />
                                                </button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="mt-16 bg-teal-900 rounded-2xl p-8 sm:p-12 text-center text-white">
                    <h2 className="text-2xl font-bold mb-4">Need something completely custom?</h2>
                    <p className="text-teal-100 mb-8 max-w-2xl mx-auto">
                        We specialize in bespoke packaging solutions. If you don't see what you're looking for, get in touch with our design team.
                    </p>
                    <Link to="/contact">
                        <Button variant="secondary" size="lg">
                            Contact Sales
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Add/Edit Product Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
                        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
                            <div className="absolute inset-0 bg-gray-500 opacity-75" onClick={() => setIsModalOpen(false)}></div>
                        </div>

                        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

                        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
                            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                                        {editingProduct ? 'Edit Product' : 'Add New Product'}
                                    </h3>
                                    <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-500">
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>
                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                    <Input
                                        label="Product Name"
                                        {...register('name', { required: 'Name is required' })}
                                        error={errors.name}
                                    />
                                    <div className="space-y-1">
                                        <label className="block text-sm font-medium text-gray-700">Description</label>
                                        <textarea
                                            {...register('description', { required: 'Description is required' })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
                                            rows="3"
                                        ></textarea>
                                        {errors.description && <p className="text-sm text-red-600">{errors.description.message}</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Product Image</label>
                                        <div className="mt-1 flex items-center space-x-4">
                                            {(imageFile || (editingProduct && editingProduct.image)) && (
                                                <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                                                    <img
                                                        src={imageFile ? URL.createObjectURL(imageFile) : editingProduct.image}
                                                        alt="Product preview"
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                            )}
                                            <div className="flex-1">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleImageChange}
                                                    className="block w-full text-sm text-gray-500
                                                        file:mr-4 file:py-2 file:px-4
                                                        file:rounded-full file:border-0
                                                        file:text-sm file:font-semibold
                                                        file:bg-teal-50 file:text-teal-700
                                                        hover:file:bg-teal-100"
                                                />
                                                <p className="mt-1 text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input
                                            label="Material"
                                            {...register('material', { required: 'Material is required' })}
                                            error={errors.material}
                                            placeholder="e.g. Corrugated"
                                        />
                                        <Input
                                            label="Finish"
                                            {...register('finish', { required: 'Finish is required' })}
                                            error={errors.finish}
                                            placeholder="e.g. Matte"
                                        />
                                    </div>
                                    <div className="mt-5 sm:mt-6">
                                        <Button type="submit" className="w-full">
                                            {editingProduct ? 'Update Product' : 'Create Product'}
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            {/* Product Details Modal */}
            <ProductDetailsModal
                product={detailsProduct}
                isOpen={!!detailsProduct}
                onClose={() => setDetailsProduct(null)}
            />
        </div>
    );
};

export default ProductCatalog;
