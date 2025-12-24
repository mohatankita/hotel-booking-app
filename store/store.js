import { calculateNights } from '@/utils/helper';
import { roomTypeLabels } from '@/utils/labels';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useBookingStore = create()(
  persist(
    (set, get) => ({
      bookings: [],
      selectedBookingId: null,

      addBooking: (bookingData) => {
        const nights = calculateNights(bookingData.checkIn, bookingData.checkOut);
        const pricePerNight = roomTypeLabels[bookingData.roomType].price;
        const totalPrice = nights * pricePerNight;

        const newBooking = {
          id: crypto.randomUUID(),
          ...bookingData,
          guestName: bookingData.firstName + ' ' + bookingData.lastName,
          status: 'confirmed',
          totalPrice,
          createdAt: new Date().toISOString(),
          nights: nights
        };

        set((state) => ({
          bookings: [newBooking, ...state.bookings],
        }));

        // return the created booking so callers can show messages/navigation
        return newBooking;
      },

      updateBooking: (id, updates) => {
        set((state) => ({
          bookings: state.bookings.map((booking) =>
            booking.id === id ? { ...booking, ...updates } : booking
          ),
        }));
      },

      deleteBooking: (id) => {
        set((state) => ({
          bookings: state.bookings.filter((booking) => booking.id !== id),
          selectedBookingId:
            state.selectedBookingId === id ? null : state.selectedBookingId,
        }));
      },

      selectBooking: (id) => {
        set({ selectedBookingId: id });
      },

      getSelectedBooking: () => {
        const state = get();
        return (
          state.bookings.find((b) => b.id === state.selectedBookingId) || null
        );
      },
    }),
    {
      name: 'hotel-bookings-storage',
    }
  )
);
