import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Package, Truck, Check, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { mockApi } from '../../services/mockApi';
import { calculatePrice } from '../../utils/pricing';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const OrderBuilder = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const productId = searchParams.get('product');

    const [price, setPrice] = useState({ unitPrice: 0, totalPrice: 0 });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { register, control, handleSubmit, watch, formState: { errors }, setValue } = useForm({
        defaultValues: {
            quantity: 100,
            unit: 'mm',
            length: 100,
            width: 100,
            height: 50,
            material: 'Corrugated Single Wall',
            printType: 'Full Color',
            coating: 'None',
            deliveryMethod: 'Delivery',
            contactName: user?.name || '',
            contactEmail: user?.email || '',
            contactPhone: user?.phone || ''
        }
    });

    const [product, setProduct] = useState(null);

    useEffect(() => {
        const fetchProductDetails = async () => {
            if (productId) {
                try {
                    const products = await mockApi.products.list();
                    const foundProduct = products.find(p => p.id === productId);
                    if (foundProduct) {
                        setProduct(foundProduct);
                        setValue('dimensions', foundProduct.dimensions);
                        setValue('material', foundProduct.material);
                        setValue('finish', foundProduct.finish);
                        // Set min quantity if current quantity is lower
                        const currentQty = watch('quantity');
                        if (currentQty < foundProduct.minQty) {
                            setValue('quantity', foundProduct.minQty);
                        }
                    }
                } catch (error) {
                    console.error('Failed to fetch product details', error);
                }
            }
        };
        fetchProductDetails();
    }, [productId, setValue, watch]);

    const formValues = watch();

    // Recalculate price when form values change
    useEffect(() => {
        const newPrice = calculatePrice(formValues);
        setPrice(newPrice);
    }, [
        formValues.quantity,
        formValues.length,
        formValues.width,
        formValues.height,
        formValues.unit,
        formValues.material,
        formValues.printType,
        formValues.coating
    ]);

    const { addToCart } = useCart();

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        try {
            const cartItem = {
                ...data,
                productId,
                productName: product?.name || 'Custom Box',
                productImage: product?.image,
                price: price,
                id: Date.now().toString() // Temporary ID for cart item
            };

            addToCart(cartItem);
            navigate('/cart');
        } catch (error) {
            console.error('Failed to add to cart', error);
            alert('Failed to add to cart. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-10">
                        <h1 className="text-3xl font-bold text-gray-900">Build Your Custom Box</h1>
                        <p className="mt-2 text-gray-600">Configure your packaging specifications and get an instant quote.</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="grid lg:grid-cols-3 gap-8">
                        {/* Left Column - Form Fields */}
                        <div className="lg:col-span-2 space-y-8">

                            {/* Section 1: Order Details */}
                            <div className="bg-white rounded-xl shadow-sm p-6 lg:p-8">
                                <div className="flex items-center mb-6">
                                    <div className="p-2 bg-teal-100 rounded-lg text-teal-600 mr-4">
                                        <Package className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">Order Details</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                                        <Input
                                            type="number"
                                            min="1"
                                            {...register('quantity', { required: 'Quantity is required', min: 1 })}
                                            error={errors.quantity}
                                        />
                                    </div>

                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Dimensions</label>
                                        <div className="grid grid-cols-3 gap-4">
                                            <Input
                                                label="Length"
                                                type="number"
                                                {...register('length', { required: 'Length is required' })}
                                                error={errors.length}
                                                suffix={formValues.unit}
                                            />
                                            <Input
                                                label="Width"
                                                type="number"
                                                {...register('width', { required: 'Width is required' })}
                                                error={errors.width}
                                                suffix={formValues.unit}
                                            />
                                            <Input
                                                label="Height"
                                                type="number"
                                                {...register('height', { required: 'Height is required' })}
                                                error={errors.height}
                                                suffix={formValues.unit}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Section 3: Shipping & Contact */}
                            <div className="bg-white rounded-xl shadow-sm p-6 lg:p-8">
                                <div className="flex items-center mb-6">
                                    <div className="p-2 bg-teal-100 rounded-lg text-teal-600 mr-4">
                                        <Truck className="w-6 h-6" />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">Shipping & Contact</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Method</label>
                                        <div className="flex space-x-4">
                                            <label className="inline-flex items-center">
                                                <input
                                                    type="radio"
                                                    value="Delivery"
                                                    {...register('deliveryMethod')}
                                                    className="form-radio text-teal-600"
                                                />
                                                <span className="ml-2">Delivery</span>
                                            </label>
                                            <label className="inline-flex items-center">
                                                <input
                                                    type="radio"
                                                    value="Pickup"
                                                    {...register('deliveryMethod')}
                                                    className="form-radio text-teal-600"
                                                />
                                                <span className="ml-2">Pickup</span>
                                            </label>
                                        </div>
                                    </div>

                                    <Input
                                        label="Contact Name"
                                        {...register('contactName', { required: 'Name is required' })}
                                        error={errors.contactName}
                                    />
                                    <Input
                                        label="Contact Phone"
                                        {...register('contactPhone', { required: 'Phone is required' })}
                                        error={errors.contactPhone}
                                    />

                                    <div className="md:col-span-2">
                                        <Input
                                            label="Shipping Address"
                                            {...register('shippingAddress', { required: 'Address is required' })}
                                            error={errors.shippingAddress}
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <div className="grid grid-cols-2 gap-6">
                                            <Input
                                                label="City"
                                                {...register('city', { required: 'City is required' })}
                                                error={errors.city}
                                            />
                                            <Input
                                                label="Postal Code"
                                                {...register('postalCode', { required: 'Postal Code is required' })}
                                                error={errors.postalCode}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* Right Column - Sticky Summary */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>

                                <div className="space-y-4 mb-6 border-b pb-6">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Quantity</span>
                                        <span className="font-medium">{formValues.quantity} units</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Dimensions</span>
                                        <span className="font-medium">
                                            {formValues.length} x {formValues.width} x {formValues.height} {formValues.unit}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Material</span>
                                        <span className="font-medium text-right max-w-[150px]">{formValues.material}</span>
                                    </div>
                                </div>

                                <div className="space-y-2 mb-8">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">Unit Price</span>
                                        <span className="text-lg font-semibold">${price.unitPrice}</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-4 border-t">
                                        <span className="text-gray-900 font-bold">Total Estimated</span>
                                        <span className="text-3xl font-bold text-teal-600">${price.totalPrice}</span>
                                    </div>
                                    <p className="text-xs text-gray-500 text-right mt-1">
                                        *Final price may vary based on artwork review
                                    </p>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full py-4 text-lg"
                                    isLoading={isSubmitting}
                                >
                                    Add to Cart
                                </Button>

                                <p className="text-xs text-center text-gray-500 mt-4">
                                    By submitting, you agree to our Terms of Service.
                                    An admin will review your order and confirm details.
                                </p>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default OrderBuilder;
