'use client';

import { forwardRef } from 'react';

const Card = forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`rounded-2xl flex flex-col h-full border-2 border-background bg-background text-card-foreground shadow-2xl cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${className}`}
    {...props}
  />
));
Card.displayName = 'Card';

const CardHeader = forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`flex flex-col space-y-1.5 p-6 rounded-lg ${className}`}
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';

const CardContent = forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={`p-6 ${className}`} {...props} />
));
CardContent.displayName = 'CardContent';

const CardFooter = forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`flex items-center p-4 ${className}`}
    {...props}
  />
));
CardFooter.displayName = 'CardFooter';

export {
  Card,
  CardHeader,
  CardFooter,
  CardContent,
};
