import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Booking {
    id: string;
    voucherId: string;
    voucherTitle: string;
    lecturerName: string;
    lecturerId?: string;
    studentName: string;
    studentEmail: string;
    selectedDate: string;
    selectedTime: string;
    questionnaire: {
        mainConcern: string;
        expectations: string;
        previousExperience: string;
        additionalNotes: string;
    };
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    createdAt: string;
    notifiedAt?: string;
}

interface BookingContextType {
    bookings: Booking[];
    createBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => Booking;
    getBookingsByStudent: (studentName: string) => Booking[];
    getBookingsByLecturer: (lecturerName: string) => Booking[];
    getBookingById: (id: string) => Booking | undefined;
    updateBookingStatus: (id: string, status: Booking['status']) => void;
    getPendingBookingsForLecturer: (lecturerName?: string) => Booking[];
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const useBookings = () => {
    const context = useContext(BookingContext);
    if (!context) {
        throw new Error('useBookings must be used within a BookingProvider');
    }
    return context;
};

interface BookingProviderProps {
    children: ReactNode;
}

const generateBookingId = () => {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `BKG-${timestamp}-${random}`;
};

export const BookingProvider: React.FC<BookingProviderProps> = ({ children }) => {
    const [bookings, setBookings] = useState<Booking[]>(() => {
        if (typeof window !== 'undefined') {
            const saved = localStorage.getItem('soul_bookings');
            return saved ? JSON.parse(saved) : [];
        }
        return [];
    });

    useEffect(() => {
        localStorage.setItem('soul_bookings', JSON.stringify(bookings));
    }, [bookings]);

    const createBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>): Booking => {
        const newBooking: Booking = {
            ...bookingData,
            id: generateBookingId(),
            status: 'pending',
            createdAt: new Date().toISOString(),
        };
        setBookings(prev => [newBooking, ...prev]);
        return newBooking;
    };

    const getBookingsByStudent = (studentName: string): Booking[] => {
        return bookings.filter(b => b.studentName === studentName);
    };

    const getBookingsByLecturer = (lecturerName: string): Booking[] => {
        return bookings.filter(b => b.lecturerName === lecturerName);
    };

    const getBookingById = (id: string): Booking | undefined => {
        return bookings.find(b => b.id === id);
    };

    const updateBookingStatus = (id: string, status: Booking['status']) => {
        setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
    };

    const getPendingBookingsForLecturer = (lecturerName?: string): Booking[] => {
        if (lecturerName) {
            return bookings.filter(b => b.lecturerName === lecturerName && b.status === 'pending');
        }
        return bookings.filter(b => b.status === 'pending');
    };

    return (
        <BookingContext.Provider value={{
            bookings,
            createBooking,
            getBookingsByStudent,
            getBookingsByLecturer,
            getBookingById,
            updateBookingStatus,
            getPendingBookingsForLecturer,
        }}>
            {children}
        </BookingContext.Provider>
    );
};

export default BookingContext;
