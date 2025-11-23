import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const SignUp = () => {
    const { register, handleSubmit, formState: { errors }, watch } = useForm();
    const { register: registerUser } = useAuth();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [authError, setAuthError] = useState('');

    const password = watch('password');

    const onSubmit = async (data) => {
        setIsLoading(true);
        setAuthError('');
        try {
            await registerUser({
                name: data.name,
                email: data.email,
                password: data.password,
                phone: data.phone
            });
            navigate('/store');
        } catch (error) {
            setAuthError(error.message || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-md">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Create your account
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Or{' '}
                        <Link to="/signin" className="font-medium text-teal-600 hover:text-teal-500">
                            sign in to existing account
                        </Link>
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
                    <div className="space-y-4">
                        <Input
                            label="Full Name"
                            type="text"
                            autoComplete="name"
                            {...register('name', { required: 'Name is required' })}
                            error={errors.name}
                        />

                        <Input
                            label="Email address"
                            type="email"
                            autoComplete="email"
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: "Invalid email address"
                                }
                            })}
                            error={errors.email}
                        />

                        <Input
                            label="Phone Number"
                            type="tel"
                            autoComplete="tel"
                            {...register('phone', { required: 'Phone number is required' })}
                            error={errors.phone}
                        />

                        <Input
                            label="Password"
                            type="password"
                            autoComplete="new-password"
                            {...register('password', {
                                required: 'Password is required',
                                minLength: {
                                    value: 8,
                                    message: "Password must be at least 8 characters"
                                }
                            })}
                            error={errors.password}
                        />

                        <Input
                            label="Confirm Password"
                            type="password"
                            autoComplete="new-password"
                            {...register('confirmPassword', {
                                required: 'Please confirm your password',
                                validate: value => value === password || "Passwords do not match"
                            })}
                            error={errors.confirmPassword}
                        />
                    </div>

                    {authError && (
                        <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">
                            {authError}
                        </div>
                    )}

                    <div>
                        <Button
                            type="submit"
                            className="w-full"
                            size="lg"
                            isLoading={isLoading}
                        >
                            Create Account
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SignUp;
