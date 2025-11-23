import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Message sent! We will get back to you shortly.');
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center mb-16">
                    <h2 className="text-base font-semibold leading-7 text-teal-600">Get in Touch</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        We'd Love to Hear From You
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Have a question about our products, pricing, or custom orders? Our team is ready to help.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Contact Info */}
                    <div>
                        <div className="bg-white rounded-2xl shadow-sm p-8 sm:p-10">
                            <h3 className="text-2xl font-bold text-gray-900 mb-8">Contact Information</h3>

                            <div className="space-y-8">
                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                                            <Phone className="h-6 w-6" />
                                        </div>
                                    </div>
                                    <div className="ml-6">
                                        <p className="text-lg font-medium text-gray-900">Phone</p>
                                        <p className="mt-1 text-gray-600">+1 (555) 123-4567</p>
                                        <p className="text-sm text-gray-500">Mon-Fri 9am-6pm EST</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                                            <Mail className="h-6 w-6" />
                                        </div>
                                    </div>
                                    <div className="ml-6">
                                        <p className="text-lg font-medium text-gray-900">Email</p>
                                        <p className="mt-1 text-gray-600">support@custombox.com</p>
                                        <p className="text-sm text-gray-500">We reply within 24 hours</p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                                            <MapPin className="h-6 w-6" />
                                        </div>
                                    </div>
                                    <div className="ml-6">
                                        <p className="text-lg font-medium text-gray-900">Office</p>
                                        <p className="mt-1 text-gray-600">
                                            123 Packaging Lane<br />
                                            Manufacturing District, NY 10001
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white rounded-2xl shadow-sm p-8 sm:p-10">
                        <h3 className="text-2xl font-bold text-gray-900 mb-8">Send us a Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                                <div>
                                    <Input label="First Name" placeholder="John" required />
                                </div>
                                <div>
                                    <Input label="Last Name" placeholder="Doe" required />
                                </div>
                            </div>

                            <Input label="Email" type="email" placeholder="john@example.com" required />

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Message
                                </label>
                                <textarea
                                    rows={4}
                                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                                    placeholder="How can we help you?"
                                    required
                                />
                            </div>

                            <Button type="submit" className="w-full" size="lg">
                                <Send className="w-4 h-4 mr-2" />
                                Send Message
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
