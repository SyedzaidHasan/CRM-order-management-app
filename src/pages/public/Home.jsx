import React, { useState, useEffect } from 'react';
import {
    Menu, X, Package, Truck, Clock, DollarSign,
    CheckCircle, Star, Phone, Mail, MapPin,
    Facebook, Twitter, Instagram, Linkedin, ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockApi } from '../../services/mockApi';

const Home = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await mockApi.products.list();
                setProducts(data);
            } catch (error) {
                console.error('Failed to fetch products', error);
            }
        };
        fetchProducts();
    }, []);

    // Features data
    const features = [
        {
            icon: <Package className="w-12 h-12 text-teal-600" />,
            title: 'Custom Box Sizes',
            description: 'Tailored dimensions to fit your exact product specifications and branding needs.'
        },
        {
            icon: <Star className="w-12 h-12 text-teal-600" />,
            title: 'Premium Materials & Finishes',
            description: 'High-quality cardboard, eco-friendly options, and luxury finishing touches.'
        },
        {
            icon: <Clock className="w-12 h-12 text-teal-600" />,
            title: 'Fast Bulk Production',
            description: 'Quick turnaround times for large orders without compromising on quality.'
        },
        {
            icon: <DollarSign className="w-12 h-12 text-teal-600" />,
            title: 'Affordable Packaging for Businesses',
            description: 'Competitive pricing with volume discounts for growing businesses.'
        }
    ];

    // Why Choose Us data
    const whyChooseUs = [
        {
            icon: <Clock className="w-10 h-10 text-teal-600" />,
            title: '24-48h Quotation',
            description: 'Fast response time for all quote requests'
        },
        {
            icon: <Truck className="w-10 h-10 text-teal-600" />,
            title: 'Doorstep Delivery',
            description: 'Nationwide shipping to your location'
        },
        {
            icon: <CheckCircle className="w-10 h-10 text-teal-600" />,
            title: 'Print-Ready Packaging',
            description: 'Professional design and printing services'
        }
    ];

    // Testimonials data
    const testimonials = [
        {
            text: 'CustomBox Co. transformed our packaging game. The quality is outstanding and our customers love the premium unboxing experience.',
            author: 'Sarah Johnson',
            company: 'Luxe Cosmetics'
        },
        {
            text: 'Fast turnaround, competitive pricing, and exceptional customer service. They handle all our bulk orders seamlessly.',
            author: 'Michael Chen',
            company: 'TechGear Solutions'
        },
        {
            text: 'The custom sizes and eco-friendly materials align perfectly with our brand values. Highly recommend for any business!',
            author: 'Emily Rodriguez',
            company: 'Green Earth Products'
        }
    ];

    // Gallery images (placeholder colors)
    const galleryImages = [
        { id: 1, color: 'from-teal-400 to-cyan-500', label: 'Premium Gift Box' },
        { id: 2, color: 'from-purple-400 to-pink-500', label: 'Custom Mailer Box' },
        { id: 3, color: 'from-orange-400 to-red-500', label: 'Product Packaging' },
        { id: 4, color: 'from-blue-400 to-indigo-500', label: 'Luxury Box Design' },
        { id: 5, color: 'from-green-400 to-teal-500', label: 'Eco-Friendly Box' },
        { id: 6, color: 'from-pink-400 to-rose-500', label: 'Branded Packaging' }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center">
                <div className="absolute inset-0 gradient-bg"></div>
                <div className="absolute inset-0 gradient-overlay"></div>

                <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Hero Content */}
                        <div className="text-white space-y-6 lg:space-y-8">
                            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                                Your Packaging, Custom Built for Your Brand
                            </h2>
                            <p className="text-lg sm:text-xl text-gray-100 leading-relaxed">
                                Premium custom box manufacturing for businesses of all sizes.
                                From bulk orders to custom sizes, we deliver exceptional quality
                                packaging that elevates your brand.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/store" className="px-8 py-4 bg-white text-teal-600 font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center">
                                    Get Custom Quote
                                </Link>
                                <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-teal-600 transition-all duration-300 ease-in-out">
                                    Explore Samples
                                </button>
                            </div>
                        </div>

                        {/* Hero Image Mockup */}
                        <div className="hidden lg:block">
                            <div className="relative">
                                <div className="w-full h-96 bg-gradient-to-br from-white/20 to-white/5 rounded-2xl backdrop-blur-sm border border-white/30 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 flex items-center justify-center">
                                    <Package className="w-32 h-32 text-white/80" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 lg:mb-16">
                        <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            Why Choose Our Custom Boxes
                        </h3>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            We provide end-to-end packaging solutions tailored to your business needs
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="p-6 lg:p-8 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 ease-in-out transform hover:-translate-y-2 group"
                            >
                                <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h4 className="text-xl font-bold text-gray-900 mb-3">
                                    {feature.title}
                                </h4>
                                <p className="text-gray-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="py-16 lg:py-24 bg-gray-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 lg:mb-16">
                        <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            Our Products
                        </h3>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Explore our range of custom packaging solutions
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.slice(0, 4).map((product) => (
                            <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 flex flex-col">
                                <div className="h-48 overflow-hidden bg-gray-200">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                                    <p className="text-gray-600 text-sm mb-4 flex-1 line-clamp-2">{product.description}</p>
                                    <Link to={`/store?product=${product.id}`} className="mt-auto">
                                        <button className="w-full py-2 px-4 bg-teal-50 text-teal-700 font-semibold rounded-lg hover:bg-teal-100 transition-colors">
                                            Customize
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/products" className="inline-flex items-center text-teal-600 font-semibold hover:text-teal-700">
                            View All Products <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Image Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
                    onClick={() => setSelectedImage(null)}
                >
                    <div className="relative max-w-4xl w-full h-96 rounded-2xl overflow-hidden">
                        <div className={`absolute inset-0 bg-gradient-to-br ${selectedImage.color}`}></div>
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors duration-300"
                        >
                            <X className="w-6 h-6 text-white" />
                        </button>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <p className="text-white text-2xl font-bold">{selectedImage.label}</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Why Choose Us Section */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
                        {whyChooseUs.map((item, index) => (
                            <div
                                key={index}
                                className="text-center p-8 rounded-xl bg-gray-50 hover:bg-teal-50 transition-all duration-300 ease-in-out transform hover:-translate-y-2 group"
                            >
                                <div className="inline-block mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                    {item.icon}
                                </div>
                                <h4 className="text-2xl font-bold text-gray-900 mb-3">
                                    {item.title}
                                </h4>
                                <p className="text-gray-600">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-16 lg:py-24 bg-gray-50">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 lg:mb-16">
                        <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                            What Our Clients Say
                        </h3>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Trusted by businesses across industries
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className="p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 ease-in-out transform hover:-translate-y-2"
                            >
                                <div className="flex mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                    ))}
                                </div>
                                <p className="text-gray-700 mb-6 leading-relaxed italic">
                                    "{testimonial.text}"
                                </p>
                                <div className="border-t pt-4">
                                    <p className="font-bold text-gray-900">{testimonial.author}</p>
                                    <p className="text-sm text-gray-500">{testimonial.company}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner Section */}
            <section className="py-16 lg:py-20 bg-gradient-to-r from-teal-600 to-teal-700">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h3 className="text-3xl lg:text-5xl font-bold text-white mb-4 lg:mb-6">
                        Ready to Build Your Custom Boxes?
                    </h3>
                    <p className="text-lg lg:text-xl text-white/90 mb-8 max-w-3xl mx-auto">
                        Bulk orders, custom printing, and fast delivery available.
                        Get started with a free quote today.
                    </p>
                    <Link to="/store" className="px-10 py-4 bg-white text-teal-600 font-bold text-lg rounded-xl hover:bg-gray-100 transition-all duration-300 ease-in-out shadow-lg hover:shadow-xl transform hover:-translate-y-1 inline-block">
                        Get Free Quote
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
