import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface OrderItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
    description?: string;
    lecturerId?: string;
    lecturerName?: string;
    type?: 'consultation' | 'course' | 'product' | 'other';
}

export interface Order {
    id: string;
    userId: string;
    userName: string;
    items: OrderItem[];
    totalPrice: number;
    status: 'pending' | 'paid' | 'completed' | 'cancelled';
    createdAt: string;
    paidAt?: string;
    completedAt?: string;
}

interface OrderContextType {
    orders: Order[];
    createOrder: (items: OrderItem[], totalPrice: number) => Order;
    getOrdersByUser: (userId: string) => Order[];
    getOrdersByLecturer: (lecturerId: string) => Order[];
    getOrderById: (orderId: string) => Order | undefined;
    updateOrderStatus: (orderId: string, status: Order['status']) => void;
    getAllOrders: () => Order[];
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const useOrders = () => {
    const context = useContext(OrderContext);
    if (!context) {
        throw new Error('useOrders must be used within an OrderProvider');
    }
    return context;
};

interface OrderProviderProps {
    children: ReactNode;
}

// Generate unique order ID
const generateOrderId = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `ORD-${timestamp}-${random}`;
};

export const OrderProvider: React.FC<OrderProviderProps> = ({ children }) => {
    const [orders, setOrders] = useState<Order[]>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('soul_orders');
            return saved ? JSON.parse(saved) : [];
        }
        return [];
    });

    // Persist to localStorage
    useEffect(() => {
        localStorage.setItem('soul_orders', JSON.stringify(orders));
    }, [orders]);

    const createOrder = (items: OrderItem[], totalPrice: number): Order => {
        const userName = localStorage.getItem('soul_user_name') || '訪客';
        const userId = localStorage.getItem('soul_user_id') || `guest-${Date.now()}`;

        const newOrder: Order = {
            id: generateOrderId(),
            userId,
            userName,
            items,
            totalPrice,
            status: 'paid', // Simulated as paid immediately
            createdAt: new Date().toISOString(),
            paidAt: new Date().toISOString(),
        };

        setOrders(prev => [newOrder, ...prev]);
        return newOrder;
    };

    const getOrdersByUser = (userId: string): Order[] => {
        return orders.filter(order => order.userId === userId);
    };

    const getOrdersByLecturer = (lecturerId: string): Order[] => {
        return orders.filter(order =>
            order.items.some(item => item.lecturerId === lecturerId)
        );
    };

    const getOrderById = (orderId: string): Order | undefined => {
        return orders.find(order => order.id === orderId);
    };

    const updateOrderStatus = (orderId: string, status: Order['status']) => {
        setOrders(prev => prev.map(order => {
            if (order.id === orderId) {
                return {
                    ...order,
                    status,
                    ...(status === 'completed' ? { completedAt: new Date().toISOString() } : {}),
                };
            }
            return order;
        }));
    };

    const getAllOrders = (): Order[] => orders;

    return (
        <OrderContext.Provider value={{
            orders,
            createOrder,
            getOrdersByUser,
            getOrdersByLecturer,
            getOrderById,
            updateOrderStatus,
            getAllOrders,
        }}>
            {children}
        </OrderContext.Provider>
    );
};

export default OrderContext;
