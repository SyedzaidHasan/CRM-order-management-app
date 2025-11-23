import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockApi } from '../services/mockApi';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for persisted token on load
        const checkAuth = async () => {
            const token = localStorage.getItem('token');
            const storedUser = localStorage.getItem('currentUser');

            if (token && storedUser) {
                try {
                    // Validate token (optional in this mock, but good practice)
                    await mockApi.auth.me(token);
                    setUser(JSON.parse(storedUser));
                } catch (error) {
                    console.error('Session expired', error);
                    logout();
                }
            }
            setLoading(false);
        };

        checkAuth();
    }, []);

    const login = async (email, password) => {
        setLoading(true);
        try {
            const { user, token } = await mockApi.auth.signIn(email, password);
            localStorage.setItem('token', token);
            localStorage.setItem('currentUser', JSON.stringify(user));
            setUser(user);
            return user;
        } catch (error) {
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const register = async (userData) => {
        setLoading(true);
        try {
            const { user, token } = await mockApi.auth.signUp(userData);
            localStorage.setItem('token', token);
            localStorage.setItem('currentUser', JSON.stringify(user));
            setUser(user);
            return user;
        } catch (error) {
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('currentUser');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
