import { CheckCircledIcon, ClockIcon, CrossCircledIcon } from "@radix-ui/react-icons";

export const roomTypeLabels = {
    standard: {
        id: 'Standard',
        name: 'Standard Room',
        price: 199,
        icon: '🛏️',
        features: ['King Size Bed', 'City View', 'Free WiFi', 'Mini Bar']
    },
    deluxe: {
        id: 'Deluxe',
        name: 'Deluxe Suite',
        price: 349,
        icon: '👑',
        features: ['Separate Living Area', 'Ocean View', 'Luxury Bathroom', 'Complimentary Breakfast']
    },
    suite: {
        id: 'Suite',
        name: 'Presidential Suite',
        price: 599,
        icon: '✨',
        features: ['2 Bedrooms', 'Private Balcony', 'Butler Service', 'Premium Amenities']
    },
};

export const statusConfig = {
    confirmed: {
        label: 'Confirmed',
        icon: CheckCircledIcon,
        className: 'bg-green-100 text-green-800 border-green-200',
    },
    pending: {
        label: 'Pending',
        icon: ClockIcon,
        className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    },
    cancelled: {
        label: 'Cancelled',
        icon: CrossCircledIcon,
        className: 'bg-red-100 text-red-800 border-red-200',
    },
};