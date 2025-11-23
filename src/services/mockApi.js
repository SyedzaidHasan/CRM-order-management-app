/**
 * Mock API Service
 * Simulates a backend API with LocalStorage persistence
 */

const DELAY_MS = 800; // Simulate network latency

// Helper to simulate network delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper to get data from storage
const getStorage = (key) => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
};

// Helper to set data to storage
const setStorage = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};

// Initialize storage with some demo data if empty
const initStorage = () => {
    let users = getStorage('users');
    if (users.length === 0) {
        const demoUsers = [
            {
                id: 'admin-1',
                name: 'Admin User',
                email: 'admin@custombox.com',
                password: 'password123', // In real app, this would be hashed
                role: 'admin',
                createdAt: new Date().toISOString()
            },
            {
                id: 'user-1',
                name: 'Demo Customer',
                email: 'customer@example.com',
                password: 'password123',
                role: 'customer',
                createdAt: new Date().toISOString()
            }
        ];
        setStorage('users', demoUsers);
    } else {
        // Ensure admin exists even if other users are present
        const adminExists = users.find(u => u.email === 'admin@custombox.com');
        if (!adminExists) {
            users.push({
                id: 'admin-1',
                name: 'Admin User',
                email: 'admin@custombox.com',
                password: 'password123',
                role: 'admin',
                createdAt: new Date().toISOString()
            });
            setStorage('users', users);
        }
    }

    if (!localStorage.getItem('orders')) {
        setStorage('orders', []);
    }

    if (!localStorage.getItem('products')) {
        const defaultProducts = [
            {
                id: 'mailer-box',
                name: 'Custom Mailer Box',
                description: 'Durable and stylish, perfect for e-commerce shipping.',
                image: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                minQty: 50,
                dimensions: '10x10x5 cm',
                material: 'Corrugated Cardboard',
                finish: 'Matte'
            },
            {
                id: 'rigid-box',
                name: 'Premium Rigid Box',
                description: 'Luxury packaging for high-end products.',
                image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                minQty: 100,
                dimensions: '20x15x8 cm',
                material: 'Rigid Board',
                finish: 'Glossy'
            },
            {
                id: 'folding-carton',
                name: 'Folding Carton',
                description: 'Lightweight and versatile for retail display.',
                image: 'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                minQty: 500,
                dimensions: '15x10x20 cm',
                material: 'Paperboard',
                finish: 'UV Coating'
            },
            {
                id: 'shipping-box',
                name: 'Shipping Box',
                description: 'Heavy-duty protection for larger items.',
                image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                minQty: 25,
                dimensions: '30x30x30 cm',
                material: 'Corrugated Double Wall',
                finish: 'None'
            }
        ];
        setStorage('products', defaultProducts);
    }
};

// Initialize on load
initStorage();

export const mockApi = {
    auth: {
        signIn: async (email, password) => {
            await delay(DELAY_MS);
            const users = getStorage('users');
            const user = users.find(u => u.email === email && u.password === password);

            if (!user) {
                throw new Error('Invalid email or password');
            }

            // Return user without password
            const { password: _, ...userWithoutPassword } = user;
            return { user: userWithoutPassword, token: 'mock-jwt-token-' + Date.now() };
        },

        signUp: async (userData) => {
            await delay(DELAY_MS);
            const users = getStorage('users');

            if (users.find(u => u.email === userData.email)) {
                throw new Error('Email already exists');
            }

            const newUser = {
                id: 'user-' + Date.now(),
                ...userData,
                role: 'customer',
                createdAt: new Date().toISOString()
            };

            users.push(newUser);
            setStorage('users', users);

            const { password: _, ...userWithoutPassword } = newUser;
            return { user: userWithoutPassword, token: 'mock-jwt-token-' + Date.now() };
        },

        me: async (token) => {
            await delay(DELAY_MS / 2);
            // In a real app, we'd validate the token. 
            // Here we just simulate a valid session check.
            if (!token) throw new Error('No token provided');
            return true;
        }
    },

    products: {
        list: async (storeId = null) => {
            await delay(DELAY_MS);
            const products = getStorage('products');
            if (storeId) {
                return products.filter(p => p.storeId === storeId);
            }
            return products;
        },

        create: async (productData) => {
            await delay(DELAY_MS);
            const products = getStorage('products');
            const newProduct = {
                id: 'prod-' + Date.now(),
                dimensions: productData.dimensions || '',
                material: productData.material || '',
                finish: productData.finish || '',
                storeId: productData.storeId || null, // Associate product with a store
                ...productData
            };
            products.push(newProduct);
            setStorage('products', products);
            return newProduct;
        },

        update: async (id, productData) => {
            await delay(DELAY_MS);
            const products = getStorage('products');
            const index = products.findIndex(p => p.id === id);
            if (index === -1) throw new Error('Product not found');

            products[index] = { ...products[index], ...productData };
            setStorage('products', products);
            return products[index];
        },

        delete: async (id) => {
            await delay(DELAY_MS);
            const products = getStorage('products');
            const filteredProducts = products.filter(p => p.id !== id);
            setStorage('products', filteredProducts);
            return true;
        }
    },

    orders: {
        list: async (userId = null, role = 'customer') => {
            await delay(DELAY_MS);
            const orders = getStorage('orders');

            if (role === 'admin') {
                return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            }

            // For stores/customers, show their own orders
            return orders
                .filter(order => order.userId === userId)
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        },

        getById: async (orderId) => {
            await delay(DELAY_MS);
            const orders = getStorage('orders');
            const order = orders.find(o => o.id === orderId);

            if (!order) {
                throw new Error('Order not found');
            }
            return order;
        },

        create: async (orderData) => {
            await delay(DELAY_MS);
            const orders = getStorage('orders');

            const newOrder = {
                id: 'ord-' + Date.now(),
                status: 'pending', // pending, confirmed, processing, shipped, cancelled
                createdAt: new Date().toISOString(),
                ...orderData
            };

            orders.push(newOrder);
            setStorage('orders', orders);
            return newOrder;
        },

        updateStatus: async (orderId, status) => {
            await delay(DELAY_MS);
            const orders = getStorage('orders');
            const index = orders.findIndex(o => o.id === orderId);

            if (index === -1) {
                throw new Error('Order not found');
            }

            orders[index] = { ...orders[index], status, updatedAt: new Date().toISOString() };
            setStorage('orders', orders);
            return orders[index];
        },

        update: async (orderId, data) => {
            await delay(DELAY_MS);
            const orders = getStorage('orders');
            const index = orders.findIndex(o => o.id === orderId);

            if (index === -1) {
                throw new Error('Order not found');
            }

            orders[index] = { ...orders[index], ...data, updatedAt: new Date().toISOString() };
            setStorage('orders', orders);
            return orders[index];
        }
    },

    uploads: {
        upload: async (file) => {
            await delay(DELAY_MS);
            // In a real app, this would upload to S3/Cloudinary
            // Here we create a fake URL (using object URL for preview if possible, but we can't persist that easily)
            // So we'll just return a mock URL and metadata

            return {
                id: 'file-' + Date.now(),
                name: file.name,
                size: file.size,
                type: file.type,
                url: URL.createObjectURL(file), // Note: This URL is temporary and won't persist across reloads perfectly in a real scenario without real backend
                uploadedAt: new Date().toISOString()
            };
        }
    }
};
