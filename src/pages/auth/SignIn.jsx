import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';

const SignIn = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isLoading, setIsLoading] = useState(false);
    const [authError, setAuthError] = useState('');

    const [searchParams] = useSearchParams();
    const redirect = searchParams.get('redirect');
    const from = location.state?.from?.pathname || redirect || '/store';

    const onSubmit = async (data) => {
        setIsLoading(true);
        setAuthError('');
        try {
            await login(data.email, data.password);
            navigate(from, { replace: true });
        } catch (error) {
            setAuthError('Invalid email or password');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-md">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Sign in to your account
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Or{' '}
                        <Link to="/signup" className="font-medium text-teal-600 hover:text-teal-500">
                            create a new account
                        </Link>
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
                    <div className="space-y-4">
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
                            label="Password"
                            type="password"
                            autoComplete="current-password"
                            {...register('password', { required: 'Password is required' })}
                            error={errors.password}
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
                            Sign in
                        </Button>
                    </div>

                    <div className="mt-4 text-center">
                        <p className="text-sm text-gray-500">
                            Demo Credentials:<br />
                            Admin: admin@custombox.com / password123<br />
                            User: customer@example.com / password123
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SignIn;
