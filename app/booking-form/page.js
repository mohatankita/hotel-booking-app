'use client';

import { useState } from "react";
import { Button } from "@/components/UI/Button";
import { Input } from "@/components/UI/Input";
import { Label } from "@/components/UI/Label";
import { useBookingStore } from "@/store/store";
import { CalendarIcon, EnvelopeClosedIcon, MobileIcon, PersonIcon, StretchHorizontallyIcon } from "@radix-ui/react-icons";
import { Select, SelectValue, SelectTrigger, SelectContent, SelectItem } from "@/components/UI/Select";
import { Textarea } from "@/components/UI/Textarea";
import Link from "next/link";
import { roomTypeLabels } from "@/utils/labels";
import { validateForm } from "@/utils/validation";
import { useRouter, useSearchParams } from "next/navigation";
import { useToast } from "@/components/UI/Toast";
import Spinner from "@/components/UI/Spinner";

export default function BookingForm() {
  const addBooking = useBookingStore((state) => state.addBooking);
  const router = useRouter();
  const { showToast } = useToast();
  const searchParams = useSearchParams();
  const initialRoomType = searchParams?.get('roomType') ?? 'standard';

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    roomType: initialRoomType,
    numberOfGuests: '',
    specialRequests: '',
  });

  const [errors, setErrors] = useState({});

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const preparedData = {
      ...formData,
      firstName: (formData.firstName || '').trim(),
      lastName: (formData.lastName || '').trim(),
      email: (formData.email || '').trim().toLowerCase(),
      phone: (formData.phone || '').trim(),
      specialRequests: (formData.specialRequests || '').trim(),
      roomType: formData.roomType,
      numberOfGuests: formData.numberOfGuests,
      checkIn: formData.checkIn,
      checkOut: formData.checkOut,
    };

    const errors = validateForm(preparedData);
    setErrors(errors);

    if (Object.keys(errors).length === 0) {
      setIsLoading(true);

      const payload = {
        ...preparedData,
        numberOfGuests: parseInt(preparedData.numberOfGuests, 10),
      };

      const newBooking = addBooking(payload);

      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        checkIn: '',
        checkOut: '',
        roomType: 'standard',
        numberOfGuests: '',
        specialRequests: '',
      });
      setErrors({});

      // show success toast and then navigate to bookings list
      showToast({ title: 'Booking Created', description: `ID: ${newBooking?.id}` });
      setTimeout(() => {
        setIsLoading(false);
        router.push('/booking-details');
      }, 700);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
      <form onSubmit={handleSubmit} className="space-y-6 mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="flex items-center gap-2">
              <PersonIcon className="w-4 h-4" />
              First Name
            </Label>
            <Input
              id="firstName"
              value={formData.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
              placeholder="John"
              className={errors.firstName ? 'border-red-500' : ''}
            />
            {errors.firstName && (
              <p className="text-sm text-red-500">{errors.firstName}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName" className="flex items-center gap-2">
              <PersonIcon className="w-4 h-4" />
              Last Name
            </Label>
            <Input
              id="firstName"
              value={formData.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
              placeholder="Doe"
              className={errors.lastName ? 'border-red-500' : ''}
            />
            {errors.lastName && (
              <p className="text-sm text-red-500">{errors.lastName}</p>
            )}
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <EnvelopeClosedIcon className="w-4 h-4" />
              Email address
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="john@example.com"
              className={errors.email ? 'border-red-500' : ''}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="flex items-center gap-2">
              <MobileIcon className="w-4 h-4" />
              Phone Number
            </Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="+1 (555) 123-4567"
              className={errors.phone ? 'border-red-500' : ''}
            />
            {errors.phone && (
              <p className="text-sm text-red-500">{errors.phone}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="numberOfGuests" className="flex items-center gap-2">
              <PersonIcon className="w-4 h-4" />
              Number of Guests
            </Label>
            <Input
              id="numberOfGuests"
              type="number"
              min="1"
              max="5"
              value={formData.numberOfGuests}
              onChange={(e) =>
                handleChange('numberOfGuests', e.target.value)
              }
              className={errors.numberOfGuests ? 'border-red-500' : ''}
            />
            {errors.numberOfGuests && (
              <p className="text-sm text-red-500">{errors.numberOfGuests}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="checkIn" className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4" />
              Check-in Date
            </Label>
            <Input
              id="checkIn"
              type="date"
              min={today}
              value={formData.checkIn}
              onChange={(e) => handleChange('checkIn', e.target.value)}
              className={errors.checkIn ? 'border-red-500' : ''}
            />
            {errors.checkIn && (
              <p className="text-sm text-red-500">{errors.checkIn}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="checkOut" className="flex items-center gap-2">
              <CalendarIcon className="w-4 h-4" />
              Check-out Date
            </Label>
            <Input
              id="checkOut"
              type="date"
              min={formData.checkIn || today}
              value={formData.checkOut}
              onChange={(e) => handleChange('checkOut', e.target.value)}
              className={errors.checkOut ? 'border-red-500' : ''}
            />
            {errors.checkOut && (
              <p className="text-sm text-red-500">{errors.checkOut}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="roomType" className="flex items-center gap-2">
            <StretchHorizontallyIcon className="w-4 h-4" />
            Room Type
          </Label>
          <Select
            value={formData.roomType}
            onValueChange={(value) => handleChange('roomType', value)}
          >
            <SelectTrigger id="roomType">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(roomTypeLabels).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {`${label.name} - ${label.price}`}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="specialRequests">
            Special Requests (Optional)
          </Label>
          <Textarea
            id="specialRequests"
            value={formData.specialRequests}
            onChange={(e) => handleChange('specialRequests', e.target.value)}
            placeholder="Any special requests or requirements..."
            rows={3}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            disabled={isLoading}
          >
            <Link href="/">Cancel</Link>
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <span className="inline-flex items-center">
                <Spinner className="w-4 h-4 text-white mr-2" />
                Creating...
              </span>
            ) : (
              'Create Booking'
            )}
          </Button>
        </div>
      </form>
  )
}
