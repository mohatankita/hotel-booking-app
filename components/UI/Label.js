'use client';

import { forwardRef } from 'react';
import { Root } from '@radix-ui/react-label';

const labelVariants = 'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70';

const Label = forwardRef(({ className, ...props }, ref) => (
  <Root
    ref={ref}
    className={`${labelVariants} ${className}`}
    {...props}
  />
));
Label.displayName = Root.displayName;

export { Label };
