'use client';

import {forwardRef } from 'react';

const base = 
  'inline-flex items-center self-center rounded-full border px-2.5 py-0.5 text-md font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2';

const variants = {
    default: 'border border-lime-500 bg-lime-500 text-background hover:bg-lime-500/80',
    secondary: 'border border-foreground0 bg-foreground text-white hover:bg-foreground/80',
    danger: 'border border-red-600/30 text-white bg-red-500 hover:bg-red-600/80 focus-visible:ring-red-600/40',
    outline: 'border border-foreground text-foreground',
};

function Badge({ className, variant, ...props }) {
    const classes = [
      base,
      variants[variant],
      className,
    ]
      .filter(Boolean)
      .join(' ')
  return (
    <div className={classes} {...props} />
  );
}

export { Badge };
