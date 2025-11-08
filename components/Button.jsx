'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { buttonHover } from '@/lib/motionVariants';
import classNames from '@/lib/classNames';

export default function Button({
  href,
  onClick,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  const baseStyles = 'inline-block font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantStyles = {
    primary: 'bg-primary hover:bg-primary-dark text-white focus:ring-primary',
    secondary: 'bg-white hover:bg-gray-100 text-primary border-2 border-primary focus:ring-primary',
    accent: 'bg-accent hover:bg-accent/90 text-white focus:ring-accent',
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const combinedClassName = classNames(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const MotionComponent = motion(href ? Link : 'button');

  return (
    <MotionComponent
      href={href}
      onClick={onClick}
      className={combinedClassName}
      variants={buttonHover}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      {...props}
    >
      {children}
    </MotionComponent>
  );
}
