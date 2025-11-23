import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-12 lg:py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-8">
                    {/* About Column */}
                    <div>
                        <h4 className="text-2xl font-bold text-white mb-4">CustomBox Co.</h4>
                        <p className="text-sm leading-relaxed mb-4">
                            Leading provider of custom packaging solutions for businesses.
                            We specialize in premium quality boxes with fast turnaround times
                            and competitive pricing.
                        </p>
                    </div>

                    {/* Quick Links Column */}
                    <div>
                        <h5 className="text-lg font-bold text-white mb-4">Quick Links</h5>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link to="/" className="hover:text-teal-500 transition-colors duration-300">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/store" className="hover:text-teal-500 transition-colors duration-300">
                                    Store
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="hover:text-teal-500 transition-colors duration-300">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link to="/terms" className="hover:text-teal-500 transition-colors duration-300">
                                    Terms & Conditions
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h5 className="text-lg font-bold text-white mb-4">Contact Us</h5>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center space-x-3">
                                <Phone className="w-4 h-4 text-teal-500" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="w-4 h-4 text-teal-500" />
                                <span>info@customboxco.com</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <MapPin className="w-4 h-4 text-teal-500" />
                                <span>123 Packaging St, Box City, BC 12345</span>
                            </li>
                        </ul>

                        {/* Social Icons */}
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-teal-600 transition-colors duration-300">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-teal-600 transition-colors duration-300">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-teal-600 transition-colors duration-300">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 bg-gray-800 rounded-lg hover:bg-teal-600 transition-colors duration-300">
                                <Linkedin className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-800 pt-8 text-center text-sm">
                    <p>&copy; 2025 CustomBox Co. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
