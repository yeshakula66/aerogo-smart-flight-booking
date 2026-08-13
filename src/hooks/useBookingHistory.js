import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'aerogo_bookings';

export function useBookingHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setBookings(JSON.parse(raw));
    } catch (err) {
      console.error('Failed to read booking history from localStorage', err);
      setBookings([]);
    }
  }, []);

  const addBooking = useCallback((booking) => {
    setBookings((prev) => {
      const next = [booking, ...prev];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (err) {
        console.error('Failed to save booking to localStorage', err);
      }
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setBookings([]);
  }, []);

  return { bookings, addBooking, clearHistory };
}
